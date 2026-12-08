'use strict';
// Chave publicável: acesso controlado por RLS. Nunca inserir service_role aqui.
window.RotaAuthConfig = Object.freeze({url:'https://eiterprcxnuontxvypio.supabase.co',key:'sb_publishable_VSZx6cyRPVfkY8g3-soSGQ_wSvk8L1-',googleEnabled:false});
window.RotaAuth = window.supabase?.createClient ? window.supabase.createClient(RotaAuthConfig.url,RotaAuthConfig.key) : null;
