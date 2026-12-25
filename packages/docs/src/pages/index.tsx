import React from 'react';
import { useRoutes } from 'react-router-dom';

import Layout from '../components/layout/Layout';
import HomeRoutes from './home';
import AboutRoutes from './about';
import DocsRoutes from './docs';

const PageRoutes = () =>
  useRoutes([
    {
      path: '/',
      element: <Layout />,
      children: [
        HomeRoutes,
        AboutRoutes,
        DocsRoutes,
      ],
    },
  ]);

export default PageRoutes;
