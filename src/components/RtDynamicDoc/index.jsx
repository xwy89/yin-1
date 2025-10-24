import React from 'react'

import { HTML5Backend } from 'react-dnd-html5-backend';
import { DndProvider } from 'react-dnd';
import ErrorBunder from './components/ErrorBundaries';

import Container from './Container'

import styles from './index.less';
import './global.less'

function BasicLayout(props) {
  return (
    <ErrorBunder>
      <div className={styles.rtLayout}>
        <DndProvider backend={HTML5Backend}>
          <Container {...props} />
        </DndProvider>
      </div>
    </ErrorBunder>

  );
}

export default BasicLayout;
