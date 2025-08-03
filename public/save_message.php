<?php

ini_set('display_errors', 1);
error_reporting(E_ALL);

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    
    $nom = $_POST['nom'] ?? '';
    $email = $_POST['email'] ?? '';
    $telephone = $_POST['telephone'] ?? '';
    $message = $_POST['message'] ?? ''; 

    if (!empty($nom) && !empty($email) && !empty($telephone) && !empty($message)) {

        
        $host = 'localhost';
        $dbname = 'evolutel';
        $username = 'root';
        $password = '';

        try {
            $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
            $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

            
            $sql = "INSERT INTO messages (nom, email, telephone, message) VALUES (?, ?, ?, ?)";
            $stmt = $pdo->prepare($sql);

            
            if ($stmt->execute([$nom, $email, $telephone, $message])) {
                echo " Message enregistré avec succès.";
            } else {
                echo " Erreur lors de l'enregistrement.";
            }
        } catch (PDOException $e) {
            echo " Erreur PDO : " . $e->getMessage();
        }
    } else {
        echo " Veuillez remplir tous les champs.";
    }
} else {
    echo " Méthode non autorisée.";
}
?>
