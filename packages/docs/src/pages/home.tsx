import React from 'react';
import { RouteObject } from 'react-router-dom';

import HomeFeature from '../features/home';

const HomeRoutes: RouteObject = {
  path: '/',
  element: <HomeFeature />,
};

export default HomeRoutes;
