<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Content-Type: application/json");

include "db.php";

$method = $_SERVER["REQUEST_METHOD"];

switch ($method) {
    case "GET":
        getBooks();
        break;

    case "POST":
        createBook();
        break;

    case "PUT":
        updateBook();
        break;

    case "DELETE":
        deleteBook();
        break;

    default:
        echo json_encode(["message" => "Invalid request"]);
}

function getBooks() {
    $conn = getConnection();
    $result = $conn->query("SELECT * FROM books ORDER BY id DESC");

    $data = [];
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode($data);
    $conn->close();
}

function createBook() {
    $data = json_decode(file_get_contents("php://input"), true);

    if (
        empty($data["title"]) ||
        empty($data["author"]) ||
        empty($data["publisher"]) ||
        empty($data["year"]) ||
        empty($data["stock"])
    ) {
        echo json_encode(["message" => "Data tidak lengkap"]);
        return;
    }

    $conn = getConnection();
    $stmt = $conn->prepare(
        "INSERT INTO books (title, author, publisher, year, stock)
         VALUES (?, ?, ?, ?, ?)"
    );
    $stmt->bind_param(
        "sssii",
        $data["title"],
        $data["author"],
        $data["publisher"],
        $data["year"],
        $data["stock"]
    );

    $stmt->execute();
    echo json_encode(["message" => "Buku ditambahkan"]);

    $stmt->close();
    $conn->close();
}

function updateBook() {
    $data = json_decode(file_get_contents("php://input"), true);

    if (empty($data["id"])) {
        echo json_encode(["message" => "ID tidak ditemukan"]);
        return;
    }

    $conn = getConnection();
    $stmt = $conn->prepare(
        "UPDATE books SET
            title = ?,
            author = ?,
            publisher = ?,
            year = ?,
            stock = ?
         WHERE id = ?"
    );

    $stmt->bind_param(
        "sssiii",
        $data["title"],
        $data["author"],
        $data["publisher"],
        $data["year"],
        $data["stock"],
        $data["id"]
    );

    $stmt->execute();
    echo json_encode(["message" => "Buku diupdate"]);

    $stmt->close();
    $conn->close();
}

function deleteBook() {
    $data = json_decode(file_get_contents("php://input"), true);

    if (empty($data["id"])) {
        echo json_encode(["message" => "ID tidak ditemukan"]);
        return;
    }

    $conn = getConnection();
    $stmt = $conn->prepare("DELETE FROM books WHERE id = ?");
    $stmt->bind_param("i", $data["id"]);

    $stmt->execute();
    echo json_encode(["message" => "Buku dihapus"]);

    $stmt->close();
    $conn->close();
}
