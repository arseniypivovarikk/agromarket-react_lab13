import 'dotenv/config';import fs from 'node:fs';import pg from 'pg';
if(!process.env.DATABASE_URL||!process.argv[2]) throw Error('DATABASE_URL и путь SQL обязательны');
const c=new pg.Client({connectionString:process.env.DATABASE_URL});await c.connect();try{console.log('База:',new URL(process.env.DATABASE_URL).host);await c.query(fs.readFileSync(process.argv[2],'utf8'));console.log('Миграция применена');}finally{await c.end()}
