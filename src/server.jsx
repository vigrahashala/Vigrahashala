import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';

export { pages, site } from './data/site.js';
export const render = (path) => renderToString(<StaticRouter location={path}><App /></StaticRouter>);
