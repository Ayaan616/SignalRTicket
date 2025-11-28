import React, { useEffect } from 'react';
import axios from 'axios';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import {
  fetchTicketsRequest,
  updateTickets,
  fetchTicketsFailure,
  type Ticket
} from '../redux/tickets/ticketSlice';
import {
  startSignalRConnection,
  stopSignalRConnection
} from '../services/signalRService';
import {
  FluentProvider,
  webLightTheme,
  DataGrid,
  DataGridBody,
  DataGridRow,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridCell,
  TableCellLayout,
  type TableColumnDefinition,
  createTableColumn,
  Button,
  Badge,
  Title1,
  Text as FluentText,
  makeStyles,
  shorthands,
  tokens,
  Card,
  Spinner,
  MessageBar,
  MessageBarBody,
  MessageBarTitle,
} from '@fluentui/react-components';
import { ArrowSyncRegular, ClockRegular } from '@fluentui/react-icons';

const API_URL = 'http://localhost:7255/api/Ticket';

const useStyles = makeStyles({
  container: {
    maxWidth: '1200px',
    margin: '40px auto',
    ...shorthands.padding('20px'),
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  card: {
    ...shorthands.padding('20px'),
    height: 'fit-content',
  },
  grid: {
    width: '100%',
  },
  statusBadge: {
    textTransform: 'uppercase',
    fontWeight: 'bold',
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    padding: '50px',
  },
});

const TicketList: React.FC = () => {
  const styles = useStyles();
  const dispatch = useAppDispatch();
  const { tickets, isLoading, error } = useAppSelector(state => state.tickets);

  const initialDataFetch = async () => {
    dispatch(fetchTicketsRequest());
    try {
      const response = await axios.get<Ticket[]>(API_URL);
      dispatch(updateTickets(response.data));
    } catch (err) {
      console.error("Initial data fetch error:", err);
      const errorMessage = axios.isAxiosError(err)
        ? err.message
        : 'An unknown error occurred during fetch.';
      dispatch(fetchTicketsFailure(errorMessage));
    }
  };

  useEffect(() => {
    initialDataFetch();
    startSignalRConnection(dispatch);

    return () => {
      stopSignalRConnection();
    };
  }, [dispatch]);

  const handleRefresh = async () => {
    try {
      await axios.post(`${API_URL}/refresh`);
    } catch (error) {
      console.error('Error triggering refresh:', error);
    }
  };

  const columns: TableColumnDefinition<Ticket>[] = [
    createTableColumn<Ticket>({
      columnId: 'id',
      compare: (a, b) => a.id - b.id,
      renderHeaderCell: () => 'ID',
      renderCell: (item) => <TableCellLayout>#{item.id}</TableCellLayout>,
    }),
    createTableColumn<Ticket>({
      columnId: 'status',
      compare: (a, b) => a.status.localeCompare(b.status),
      renderHeaderCell: () => 'Status',
      renderCell: (item) => {
        let color: 'success' | 'warning' | 'danger' | 'brand' = 'brand';
        if (item.status === 'Open') color = 'warning';
        if (item.status === 'In Progress') color = 'brand';
        if (item.status === 'Closed') color = 'success';
        if (item.status === 'New') color = 'danger';

        return (
          <TableCellLayout>
            <Badge appearance="tint" color={color} className={styles.statusBadge}>
              {item.status}
            </Badge>
          </TableCellLayout>
        );
      },
    }),
    createTableColumn<Ticket>({
      columnId: 'title',
      compare: (a, b) => a.title.localeCompare(b.title),
      renderHeaderCell: () => 'Title',
      renderCell: (item) => (
        <TableCellLayout>
          <FluentText weight="semibold">{item.title}</FluentText>
        </TableCellLayout>
      ),
    }),
    createTableColumn<Ticket>({
      columnId: 'description',
      renderHeaderCell: () => 'Description',
      renderCell: (item) => (
        <TableCellLayout truncate>{item.description}</TableCellLayout>
      ),
    }),
    createTableColumn<Ticket>({
      columnId: 'createdAt',
      compare: (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      renderHeaderCell: () => 'Created At',
      renderCell: (item) => (
        <TableCellLayout media={<ClockRegular />}>
          {new Date(item.createdAt).toLocaleString()}
        </TableCellLayout>
      ),
    }),
  ];

  return (
    <FluentProvider theme={webLightTheme}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <Title1>Ticket Dashboard</Title1>
            <div>
              <FluentText size={400} weight="medium">Total Tickets: </FluentText>
              <FluentText size={400} weight="bold">{tickets.length}</FluentText>
              <Badge appearance="filled" color="danger" style={{ marginLeft: '10px' }}>LIVE</Badge>
            </div>
          </div>
          <Button
            appearance="primary"
            icon={<ArrowSyncRegular />}
            onClick={handleRefresh}
            size="large"
          >
            Refresh Data
          </Button>
        </div>

        {error && (
          <MessageBar intent="error" style={{ marginBottom: '20px' }}>
            <MessageBarBody>
              <MessageBarTitle>Error</MessageBarTitle>
              {error}
            </MessageBarBody>
          </MessageBar>
        )}

        <Card className={styles.card}>
          {isLoading ? (
            <div className={styles.loading}>
              <Spinner label="Loading tickets..." size="huge" />
            </div>
          ) : (
            <DataGrid
              items={tickets}
              columns={columns}
              sortable
              selectionMode="single"
              getRowId={(item) => item.id.toString()}
              className={styles.grid}
            >
              <DataGridHeader>
                <DataGridRow>
                  {({ renderHeaderCell }) => (
                    <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
                  )}
                </DataGridRow>
              </DataGridHeader>
              <DataGridBody>
                {({ item, rowId }) => (
                  <DataGridRow key={rowId}>
                    {({ renderCell }) => (
                      <DataGridCell>{renderCell(item)}</DataGridCell>
                    )}
                  </DataGridRow>
                )}
              </DataGridBody>
            </DataGrid>
          )}
        </Card>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <FluentText size={200} style={{ color: tokens.colorNeutralForeground3 }}>
            Click <strong>Refresh Data</strong> to generate a new random ticket via the API.
          </FluentText>
        </div>
      </div>
    </FluentProvider>
  );
};

export default TicketList;