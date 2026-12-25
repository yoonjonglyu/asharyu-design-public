import React from 'react';
import styled from '@emotion/styled';
import { useI18n } from '../../i18n/I18nContext';

export interface PropItem {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
  required?: boolean;
}

export interface SpecTableProps {
  title?: string;
  items: PropItem[];
}

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  margin: var(--asharyu-spacing-base) 0 var(--asharyu-spacing-void);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  box-shadow: var(--asharyu-elevation-dam-muk);
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-family: var(--asharyu-font-family-sans);

  & th,
  & td {
    padding: var(--asharyu-spacing-moderate) var(--asharyu-spacing-base);
    border-bottom: var(--asharyu-stroke-weight-sharp) solid
      var(--asharyu-color-semantic-border-primary);
    font-size: var(--asharyu-font-semantic-body2);
    vertical-align: top;
  }

  & tr:last-child td {
    border-bottom: none;
  }

  & th {
    background-color: var(--asharyu-color-semantic-background);
    font-weight: 600;
    font-family: var(--asharyu-font-family-serif);
    color: var(--asharyu-color-semantic-text);
    font-size: var(--asharyu-font-semantic-caption);
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
`;

const PropName = styled.code`
  font-family: var(--asharyu-font-family-mono);
  font-weight: 700;
  color: var(--asharyu-color-semantic-action-primary);
  font-size: 0.85rem;
  background-color: var(--asharyu-color-semantic-background);
  padding: 2px 6px;
  border-radius: var(--asharyu-radius-delicate);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
`;

const RequiredTag = styled.span`
  color: var(--asharyu-color-semantic-danger-primary);
  font-size: 0.75rem;
  margin-left: 4px;
  font-weight: 700;
`;

const PropType = styled.code`
  font-family: var(--asharyu-font-family-mono);
  font-size: 0.8rem;
  color: var(--asharyu-color-semantic-info-primary);
  word-break: break-all;
`;

const DefaultVal = styled.code`
  font-family: var(--asharyu-font-family-mono);
  font-size: 0.8rem;
  color: var(--asharyu-color-semantic-text);
  opacity: 0.85;
`;

export const SpecTable: React.FC<SpecTableProps> = ({ items }) => {
  const { t } = useI18n();

  return (
    <TableWrapper>
      <Table>
        <thead>
          <tr>
            <th style={{ width: '22%' }}>{t.componentShowcase.thProperty}</th>
            <th style={{ width: '28%' }}>{t.componentShowcase.thType}</th>
            <th style={{ width: '18%' }}>{t.componentShowcase.thDefault}</th>
            <th>{t.componentShowcase.thDescription}</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.name}>
              <td>
                <PropName>{item.name}</PropName>
                {item.required && <RequiredTag title="Required">*</RequiredTag>}
              </td>
              <td>
                <PropType>{item.type}</PropType>
              </td>
              <td>
                <DefaultVal>{item.defaultValue || '-'}</DefaultVal>
              </td>
              <td>{item.description}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </TableWrapper>
  );
};

export default SpecTable;
