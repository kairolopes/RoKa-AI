import 'dotenv/config';
import { Make } from '@makehq/sdk';

const apiKey = process.env.MAKE_API_KEY;
// Base URL varia conforme a região (eu1, eu2, us1, etc.)
// Verifique a URL da sua conta Make
const baseUrl = process.env.MAKE_BASE_URL || 'eu2.make.com';

if (!apiKey || apiKey === 'your_api_key_here') {
  console.error('⚠️  Por favor, configure sua MAKE_API_KEY no arquivo .env');
  console.log('Exemplo: MAKE_API_KEY=seu_token_aqui');
  process.exit(1);
}

const make = new Make(apiKey, baseUrl);

async function main() {
  try {
    console.log(`🔄 Conectando ao Make API (${baseUrl})...`);
    
    // Tenta obter informações do usuário atual para testar a conexão
    const user = await make.users.me();
    
    console.log('✅ Conexão bem-sucedida!');
    console.log('👤 Usuário:', user.name || user.email || user.id);
    console.log('📧 Email:', user.email);
    console.log('🌍 Organização:', user.organizationId);
    
    // Exemplo: Listar cenários (descomente para usar)
    // const scenarios = await make.scenarios.list({ limit: 5 });
    // console.log('📋 Cenários recentes:', scenarios);

  } catch (error) {
    console.error('❌ Erro ao conectar:', error.message);
    if (error.response) {
      console.error('Detalhes:', error.response.data);
    } else {
        console.log('Dica: Verifique se sua API Key está correta e se a região (MAKE_BASE_URL) corresponde à sua conta (ex: eu1.make.com, us1.make.com).');
    }
  }
}

main();
