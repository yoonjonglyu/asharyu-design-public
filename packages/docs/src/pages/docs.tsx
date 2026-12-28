import React from 'react';
import { RouteObject } from 'react-router-dom';

import OverviewContents from '../features/docs/OverviewContents';
import TokenContent from '../features/docs/TokenContents';
import IntegrationContents from '../features/docs/IntegrationContents';
import ButtonContents from '../features/docs/ButtonContents';
import CardContents from '../features/docs/CardContents';
import ModalContents from '../features/docs/ModalContents';
import InputContents from '../features/docs/InputContents';
import NavigationContents from '../features/docs/NavigationContents';
import BadgeContents from '../features/docs/BadgeContents';
import TagContents from '../features/docs/TagContents';
import LoadingContents from '../features/docs/LoadingContents';
import AlertContents from '../features/docs/AlertContents';
import AvatarContents from '../features/docs/AvatarContents';
import AccordionContents from '../features/docs/AccordionContents';
import CheckboxContents from '../features/docs/CheckboxContents';
import RadioContents from '../features/docs/RadioContents';
import SwitchContents from '../features/docs/SwitchContents';
import SelectContents from '../features/docs/SelectContents';
import CommandPaletteContents from '../features/docs/CommandPaletteContents';
import DataTableContents from '../features/docs/DataTableContents';
import DataChartContents from '../features/docs/DataChartContents';
import DataHeatmapContents from '../features/docs/DataHeatmapContents';
import TreeViewContents from '../features/docs/TreeViewContents';
import NotificationListContents from '../features/docs/NotificationListContents';
import MultiSelectContents from '../features/docs/MultiSelectContents';
import SliderContents from '../features/docs/SliderContents';
import TextareaContents from '../features/docs/TextareaContents';
import TextFieldContents from '../features/docs/TextFieldContents';
import ToastContents from '../features/docs/ToastContents';
import ProgressContents from '../features/docs/ProgressContents';
import TooltipContents from '../features/docs/TooltipContents';
import PopoverContents from '../features/docs/PopoverContents';
import DividerContents from '../features/docs/DividerContents';
import TypographyContents from '../features/docs/TypographyContents';
import FieldContents from '../features/docs/FieldContents';
import SurfaceContents from '../features/docs/SurfaceContents';
import BoxContents from '../features/docs/BoxContents';

const DocsRoutes: RouteObject = {
  path: 'docs',
  children: [
    {
      index: true,
      element: <OverviewContents />,
    },
    {
      path: 'tokens',
      element: <TokenContent />,
    },
    {
      path: 'integration',
      element: <IntegrationContents />,
    },
    {
      path: 'typography',
      element: <TypographyContents />,
    },
    {
      path: 'divider',
      element: <DividerContents />,
    },
    {
      path: 'box',
      element: <BoxContents />,
    },
    {
      path: 'surface',
      element: <SurfaceContents />,
    },
    {
      path: 'button',
      element: <ButtonContents />,
    },
    {
      path: 'card',
      element: <CardContents />,
    },
    {
      path: 'badge',
      element: <BadgeContents />,
    },
    {
      path: 'tag',
      element: <TagContents />,
    },
    {
      path: 'avatar',
      element: <AvatarContents />,
    },
    {
      path: 'accordion',
      element: <AccordionContents />,
    },
    {
      path: 'input',
      element: <InputContents />,
    },
    {
      path: 'textarea',
      element: <TextareaContents />,
    },
    {
      path: 'textfield',
      element: <TextFieldContents />,
    },
    {
      path: 'field',
      element: <FieldContents />,
    },
    {
      path: 'select',
      element: <SelectContents />,
    },
    {
      path: 'command-palette',
      element: <CommandPaletteContents />,
    },
    {
      path: 'data-table',
      element: <DataTableContents />,
    },
    {
      path: 'data-chart',
      element: <DataChartContents />,
    },
    {
      path: 'data-heatmap',
      element: <DataHeatmapContents />,
    },
    {
      path: 'tree-view',
      element: <TreeViewContents />,
    },
    {
      path: 'notification-list',
      element: <NotificationListContents />,
    },
    {
      path: 'multi-select',
      element: <MultiSelectContents />,
    },
    {
      path: 'checkbox',
      element: <CheckboxContents />,
    },
    {
      path: 'radio',
      element: <RadioContents />,
    },
    {
      path: 'switch',
      element: <SwitchContents />,
    },
    {
      path: 'slider',
      element: <SliderContents />,
    },
    {
      path: 'alert',
      element: <AlertContents />,
    },
    {
      path: 'toast',
      element: <ToastContents />,
    },
    {
      path: 'loading',
      element: <LoadingContents />,
    },
    {
      path: 'progress',
      element: <ProgressContents />,
    },
    {
      path: 'modal',
      element: <ModalContents />,
    },
    {
      path: 'tooltip',
      element: <TooltipContents />,
    },
    {
      path: 'popover',
      element: <PopoverContents />,
    },
    {
      path: 'navigation',
      element: <NavigationContents />,
    },
  ],
};

export default DocsRoutes;
