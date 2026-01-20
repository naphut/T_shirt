<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit();
}

require_once 'config.php';
require_once 'JWT.php';

// Polyfill for getallheaders
if (!function_exists('getallheaders')) {
    function getallheaders() {
        $headers = [];
        foreach ($_SERVER as $name => $value) {
            if (substr($name, 0, 5) == 'HTTP_') {
                $headers[str_replace(' ', '-', ucwords(strtolower(str_replace('_', ' ', substr($name, 5)))))] = $value;
            }
        }
        return $headers;
    }
}

// Database Connection
try {
    $db = new PDO("mysql:host=".DB_HOST.";dbname=".DB_NAME.";charset=utf8", DB_USER, DB_PASS);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    die(json_encode(["error" => "Critical Node Failure: DB Connection"]));
}

/**
 * ROBUST ROUTING LOGIC
 * Correctly extracts the endpoint relative to index.php regardless of server setup.
 */
$endpoint = "";
if (isset($_SERVER['PATH_INFO'])) {
    $endpoint = trim($_SERVER['PATH_INFO'], '/');
} else {
    $requestUri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    $scriptName = $_SERVER['SCRIPT_NAME'];
    // Handle cases where the script name is part of the URI
    if (strpos($requestUri, $scriptName) === 0) {
        $endpoint = trim(substr($requestUri, strlen($scriptName)), '/');
    } else {
        // Fallback for rewrite rules where index.php is hidden
        $path = explode('/', trim($requestUri, '/'));
        if (isset($path[0]) && $path[0] === 'api') array_shift($path);
        $endpoint = implode('/', $path);
    }
}

$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents("php://input"), true);

function getAuthUser() {
    $headers = getallheaders();
    $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';
    if (preg_match('/Bearer\s(\S+)/', $authHeader, $matches)) {
        return JWT::decode($matches[1], JWT_SECRET);
    }
    return null;
}

function verifyAuth() {
    $user = getAuthUser();
    if (!$user) {
        http_response_code(401);
        die(json_encode(["error" => "Session Terminated: Unauthorized"]));
    }
    return $user;
}

function verifyAdmin() {
    $user = verifyAuth();
    if ($user->role !== 'admin') {
        http_response_code(403);
        die(json_encode(["error" => "Access Forbidden: Admin Protocol Required"]));
    }
    return $user;
}

// ROUTE DISPATCHER
switch ($endpoint) {
    case 'auth/register':
        if ($method !== 'POST') break;
        $hash = password_hash($input['password'], PASSWORD_BCRYPT);
        $stmt = $db->prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'user')");
        try {
            $stmt->execute([$input['name'], $input['email'], $hash]);
            echo json_encode(["message" => "Account Registered"]);
        } catch (Exception $e) {
            http_response_code(400);
            echo json_encode(["error" => "Identity Conflict: Email already exists"]);
        }
        break;

    case 'auth/login':
        if ($method !== 'POST') break;
        $stmt = $db->prepare("SELECT * FROM users WHERE email = ?");
        $stmt->execute([$input['email']]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($user && password_verify($input['password'], $user['password'])) {
            $token = JWT::encode(["id" => (int)$user['id'], "role" => $user['role'], "name" => $user['name']], JWT_SECRET);
            echo json_encode([
                "token" => $token,
                "user" => ["id" => (int)$user['id'], "name" => $user['name'], "role" => $user['role'], "email" => $user['email']]
            ]);
        } else {
            http_response_code(401);
            echo json_encode(["error" => "Invalid Credentials"]);
        }
        break;

    case 'auth/me':
        $user = verifyAuth();
        echo json_encode($user);
        break;

    case 'products':
        if ($method === 'GET') {
            $stmt = $db->query("SELECT p.*, c.name as category_name FROM products p JOIN categories c ON p.category_id = c.id WHERE p.is_active = 1");
            echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
        }
        break;

    case 'orders':
        if ($method === 'POST') {
            $auth = verifyAuth();
            $stmt = $db->prepare("INSERT INTO orders (user_id, total_amount, address, status) VALUES (?, ?, ?, 'pending')");
            $stmt->execute([$auth->id, $input['total'], $input['address']]);
            $orderId = $db->lastInsertId();
            
            if (isset($input['items'])) {
                foreach ($input['items'] as $item) {
                    $stmtItem = $db->prepare("INSERT INTO order_items (order_id, product_id, quantity, price_at_time, selected_size, selected_color) VALUES (?, ?, ?, ?, ?, ?)");
                    $stmtItem->execute([
                        $orderId, 
                        $item['product']['id'], 
                        $item['quantity'], 
                        $item['product']['price'],
                        $item['selectedSize'],
                        $item['selectedColor']
                    ]);
                }
            }
            echo json_encode(["message" => "Order Secured", "orderId" => $orderId]);
        }
        break;

    case 'admin/dashboard':
        verifyAdmin();
        $revenue = $db->query("SELECT SUM(total_amount) as total FROM orders WHERE status = 'completed'")->fetch();
        $ordersCount = $db->query("SELECT COUNT(*) as count FROM orders")->fetch();
        $usersCount = $db->query("SELECT COUNT(*) as count FROM users WHERE role = 'user'")->fetch();
        echo json_encode([
            "revenue" => (float)($revenue['total'] ?? 0),
            "orders" => (int)$ordersCount['count'],
            "users" => (int)$usersCount['count']
        ]);
        break;

    case 'admin/orders':
        verifyAdmin();
        if ($method === 'GET') {
            $stmt = $db->query("SELECT o.*, u.name as customer_name FROM orders o JOIN users u ON o.user_id = u.id ORDER BY o.created_at DESC");
            echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
        } else if ($method === 'PUT') {
            $stmt = $db->prepare("UPDATE orders SET status = ? WHERE id = ?");
            $stmt->execute([$input['status'], $input['id']]);
            echo json_encode(["message" => "Order Logic Updated"]);
        }
        break;

    case 'admin/products':
        verifyAdmin();
        if ($method === 'GET') {
            $stmt = $db->query("SELECT p.*, c.name as category_name FROM products p JOIN categories c ON p.category_id = c.id");
            echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
        } else if ($method === 'POST') {
            $stmt = $db->prepare("INSERT INTO products (name_json, description_json, price, typical_price, category_id, brand, stock, image_url, images_json, material) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->execute([
                json_encode($input['name']),
                json_encode($input['description']),
                $input['price'],
                $input['typicalPrice'],
                $input['categoryId'],
                $input['brand'],
                $input['stock'],
                $input['imageUrl'],
                json_encode($input['images'] ?? []),
                $input['material']
            ]);
            echo json_encode(["message" => "Product Created", "id" => $db->lastInsertId()]);
        }
        break;

    case 'admin/users':
        verifyAdmin();
        if ($method === 'GET') {
            $stmt = $db->query("SELECT id, name, email, role, status, created_at FROM users WHERE role = 'user' ORDER BY created_at DESC");
            echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
        } else if ($method === 'PUT') {
            $stmt = $db->prepare("UPDATE users SET status = ? WHERE id = ?");
            $stmt->execute([$input['status'] ? 1 : 0, $input['id']]);
            echo json_encode(["message" => "User Node Access Updated"]);
        }
        break;

    default:
        http_response_code(404);
        echo json_encode([
            "error" => "Endpoint not found",
            "endpoint" => $endpoint,
            "method" => $method,
            "debug" => [
                "PATH_INFO" => $_SERVER['PATH_INFO'] ?? 'null',
                "REQUEST_URI" => $_SERVER['REQUEST_URI'] ?? 'null',
                "SCRIPT_NAME" => $_SERVER['SCRIPT_NAME'] ?? 'null'
            ]
        ]);
        break;
}
?>