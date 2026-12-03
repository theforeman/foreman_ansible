import React from 'react';
import EmptyState from 'foremanReact/components/common/EmptyState/EmptyStatePattern';
import { ExclamationCircleIcon } from '@patternfly/react-icons';
import { translate as __ } from 'foremanReact/common/I18n';

const ErrorState = props => (
  <EmptyState
    header={__('Error!')}
    icon={<ExclamationCircleIcon />}
    {...props}
    status="danger"
  />
);

export default ErrorState;
