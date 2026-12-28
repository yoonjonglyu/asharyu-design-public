import React from 'react';
import { useRoutes } from 'react-router-dom';

import Layout from '../components/layout/Layout';
import HomeRoutes from './home';
import AboutRoutes from './about';
import DocsRoutes from './docs';
const AiCommand = React.lazy(() => import('../features/aiCommand/index.js').then(m=>({default:m.AiCommand})));
const FreeGallery = React.lazy(() => import('../features/freeGallery/index.js').then(m=>({default:m.FreeGallery})));

const PageRoutes = () =>
  useRoutes([
    {
      path: '/',
      element: <Layout />,
      children: [
        HomeRoutes,
        AboutRoutes,
        DocsRoutes,
        { path: '/ai-command', element: <React.Suspense fallback={<div role="status">...</div>}><AiCommand /></React.Suspense> },
        { path: '/blocks', element: <React.Suspense fallback={<div role="status">…</div>}><FreeGallery /></React.Suspense> },
      ],
    },
  ]);

export default PageRoutes;
