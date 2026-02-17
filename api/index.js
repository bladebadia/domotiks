import { join } from 'path';

const { handler } = await import(join(process.cwd(), 'dist/ssr/index.js'));

export default handler;
