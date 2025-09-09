#!/usr/bin/env node

/**
 * Script de test pour la connexion MCP Figma
 * Usage: node test-figma-mcp.js
 */

import dotenv from 'dotenv';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Configuration
dotenv.config({ path: '.env.local' });

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const FIGMA_ACCESS_TOKEN = process.env.FIGMA_ACCESS_TOKEN;
const FIGMA_FILE_KEY = process.env.FIGMA_FILE_KEY || 'r3r3Exe7LU3xYRIOBIuYBr';

console.log('🚀 Test de connexion MCP Figma...\n');

// Test 1: Vérifier le serveur MCP communautaire
async function testCommunityMCPServer() {
  console.log('📡 Test du serveur MCP communautaire...');
  
  if (!FIGMA_ACCESS_TOKEN || FIGMA_ACCESS_TOKEN === 'your_figma_personal_access_token_here') {
    console.log('❌ Token Figma non configuré dans .env.local');
    console.log('   1. Allez sur https://www.figma.com/developers/api#authentication');
    console.log('   2. Créez un Personal Access Token');
    console.log('   3. Ajoutez-le dans lumiron-EM-front/.env.local');
    return false;
  }

  try {
    const mcpPath = join(__dirname, 'mcp-figma', 'build', 'index.js');
    console.log(`   Chemin du serveur MCP: ${mcpPath}`);
    
    // Lancer le serveur MCP
    const child = spawn('node', [mcpPath], {
      env: { ...process.env, FIGMA_ACCESS_TOKEN },
      stdio: ['pipe', 'pipe', 'pipe']
    });

    return new Promise((resolve) => {
      let output = '';
      
      child.stdout.on('data', (data) => {
        output += data.toString();
        console.log('   📤 Sortie:', data.toString().trim());
      });

      child.stderr.on('data', (data) => {
        console.log('   ⚠️  Erreur:', data.toString().trim());
      });

      child.on('close', (code) => {
        console.log(`   🏁 Serveur MCP fermé avec le code: ${code}`);
        resolve(code === 0);
      });

      // Test simple: envoyer une requête après 2 secondes
      setTimeout(() => {
        console.log('   📨 Envoi d\'une requête de test...');
        child.stdin.write(JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "initialize",
          params: {}
        }) + '\n');
        
        // Fermer après 5 secondes
        setTimeout(() => {
          child.kill();
        }, 3000);
      }, 2000);
    });
  } catch (error) {
    console.log('   ❌ Erreur lors du test:', error.message);
    return false;
  }
}

// Test 2: Test API Figma directe
async function testFigmaAPI() {
  console.log('\n🔗 Test de l\'API Figma directe...');
  
  if (!FIGMA_ACCESS_TOKEN || FIGMA_ACCESS_TOKEN === 'your_figma_personal_access_token_here') {
    console.log('❌ Token Figma non configuré');
    return false;
  }

  try {
    const response = await fetch(`https://api.figma.com/v1/files/${FIGMA_FILE_KEY}`, {
      headers: {
        'X-Figma-Token': FIGMA_ACCESS_TOKEN
      }
    });

    if (response.ok) {
      const data = await response.json();
      console.log('✅ Connexion API Figma réussie !');
      console.log(`   📄 Fichier: ${data.name}`);
      console.log(`   📅 Dernière modification: ${new Date(data.lastModified).toLocaleString()}`);
      console.log(`   🔢 Nombre de pages: ${Object.keys(data.document.children).length}`);
      return true;
    } else {
      console.log('❌ Erreur API Figma:', response.status, response.statusText);
      return false;
    }
  } catch (error) {
    console.log('❌ Erreur lors du test API:', error.message);
    return false;
  }
}

// Test 3: Vérifier le serveur MCP officiel
async function testOfficialMCPServer() {
  console.log('\n🏢 Test du serveur MCP officiel Figma...');
  
  try {
    const response = await fetch('http://localhost:3845/mcp', {
      method: 'GET',
      headers: {
        'Accept': 'text/event-stream'
      }
    });

    if (response.ok) {
      console.log('✅ Serveur MCP officiel Figma détecté !');
      console.log('   📝 Assurez-vous d\'avoir activé "Enable local MCP Server" dans Figma Desktop');
      return true;
    } else {
      console.log('❌ Serveur MCP officiel non disponible');
      console.log('   📝 Instructions:');
      console.log('   1. Téléchargez Figma Desktop');
      console.log('   2. Allez dans Preferences');
      console.log('   3. Cochez "Enable local MCP Server"');
      return false;
    }
  } catch (error) {
    console.log('❌ Serveur MCP officiel non accessible:', error.message);
    console.log('   📝 Figma Desktop n\'est probablement pas lancé avec MCP activé');
    return false;
  }
}

// Exécution des tests
async function runAllTests() {
  console.log('='.repeat(60));
  console.log('🧪 TESTS DE CONNEXION MCP FIGMA');
  console.log('='.repeat(60));

  const results = {
    api: await testFigmaAPI(),
    official: await testOfficialMCPServer(),
    community: await testCommunityMCPServer()
  };

  console.log('\n' + '='.repeat(60));
  console.log('📊 RÉSULTATS DES TESTS');
  console.log('='.repeat(60));
  console.log(`API Figma directe:      ${results.api ? '✅' : '❌'}`);
  console.log(`MCP Officiel:           ${results.official ? '✅' : '❌'}`);
  console.log(`MCP Communautaire:      ${results.community ? '✅' : '❌'}`);
  
  if (results.api) {
    console.log('\n🎉 Vous pouvez commencer à utiliser l\'intégration Figma !');
    if (results.official) {
      console.log('   Recommandation: Utilisez le serveur MCP officiel de Figma');
    } else if (results.community) {
      console.log('   Recommandation: Utilisez le serveur MCP communautaire');
    } else {
      console.log('   Recommandation: Utilisez l\'API Figma directe pour l\'instant');
    }
  } else {
    console.log('\n❌ Configuration du token Figma requise avant de continuer');
  }
  
  console.log('\n📚 Prochaines étapes:');
  console.log('   1. Configurez votre token Figma dans .env.local');
  console.log('   2. Relancez ce test avec: node test-figma-mcp.js');
  console.log('   3. Utilisez les outils MCP dans Claude Code');
}

// Lancement du script
runAllTests().catch(console.error);