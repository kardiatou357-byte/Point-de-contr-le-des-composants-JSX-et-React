// src/App.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Essentiel pour React-Bootstrap
import { Card, Button, Container } from 'react-bootstrap';

// Import de nos composants de produit
import Name from './components/Name.js';
import Price from './components/Price.js';
import Description from './components/Description.js';
import Image from './components/Image.js';
import products from './product';   

// --- CONFIGURATION DU PRÉNOM ---
// Changez la valeur ci-dessous pour tester les deux scénarios :
// Exemple 1 : const firstName = "Amadou";
// Exemple 2 : const firstName = "";
const firstName = "Kardiatou DEME";

// Image de profil affichée si le prénom existe
const profileImageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXbEgVAg1M41jJHns8f9GWhdtdP7GV7pFW7HK7ehZ1UA&s=10";

function App() {
  return (
    <Container style={{ backgroundColor: '#f8f9fa', padding: '40px 20px', minHeight: '100vh', borderRadius: '15px' }}>

      {/* Cartes des Produits en React-Bootstrap */}
      <div className="d-flex flex-wrap justify-content-center gap-4 mb-5">
        {products.map((product, index) => (
          <Card key={index} style={{ width: '22rem', borderRadius: '15px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', overflow: 'hidden', border: 'none' }}>
            <div style={{ padding: '15px' }}>
              <Image index={index} />
            </div>
            <Card.Body className="pt-0">
              <h5 className="mt-2" style={{ fontWeight: 'bold', color: '#2c3e50' }}>
                <Name index={index} />
              </h5>
              <h6 className="text-success mb-3" style={{ fontWeight: '600', fontSize: '1.1rem' }}>
                <Price index={index} />
              </h6>
              <div className="my-3" style={{ fontSize: '0.9rem', color: '#7f8c8d', minHeight: '70px' }}>
                <Description index={index} />
              </div>
              <Button variant="dark" className="w-100" style={{ borderRadius: '8px', fontWeight: '600' }}>
                Acheter maintenant
              </Button>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* Section Message de Bienvenue Personnalisé */}
      <div className="text-center" style={{ fontFamily: 'sans-serif' }}>
        <h3 style={{ fontWeight: '600', color: '#2c3e50' }}>
          {firstName ? `Bonjour, ${firstName} !` : "Bonjour, là !"}
        </h3>

        {/* Affichage conditionnel de l'image si le prénom est fourni */}
        {firstName && (
          <div className="mt-3">
            <img
              src={profileImageUrl}
              alt="Avatar utilisateur"
              style={{
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                border: '3px solid #2ecc71',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
              }}
            />
          </div>
        )}
      </div>

    </Container>
  );
}

export default App;
