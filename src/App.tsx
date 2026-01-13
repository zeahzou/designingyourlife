import { useState, useEffect } from 'react';
import { Container, CssBaseline, Box, Button } from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import ActivityForm from './components/ActivityForm';
import ActivityList from './components/ActivityList';
import { Activity, ActivityFormData } from './types/activity';
import { exportActivitiesToCSV } from './utils/exportCSV';
import './App.css';

function App() {
  const [activities, setActivities] = useState<Activity[]>(() => {
    const saved = localStorage.getItem('activities');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('activities', JSON.stringify(activities));
  }, [activities]);

  const handleAddActivity = (data: ActivityFormData) => {
    const newActivity: Activity = {
      ...data,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };
    setActivities([newActivity, ...activities]);
  };

  const handleDeleteActivity = (id: string) => {
    setActivities(activities.filter(activity => activity.id !== id));
  };

  const handleExportCSV = () => {
    exportActivitiesToCSV(activities);
  };

  return (
    <>
      <CssBaseline />
      <Container maxWidth="md">
        <Box sx={{ my: 4 }}>
          <ActivityForm onSubmit={handleAddActivity} />
          <ActivityList 
            activities={activities}
            onDelete={handleDeleteActivity}
          />
          {activities.length > 0 && (
            <Box sx={{ mt: 3, pl: 2 }}>
              <Button
                variant="outlined"
                startIcon={<FileDownloadIcon />}
                onClick={handleExportCSV}
                sx={{
                  borderColor: '#9b9297',
                  color: '#9b9297',
                  '&:hover': {
                    borderColor: '#7a7277',
                    backgroundColor: 'rgba(155, 146, 151, 0.08)',
                  },
                }}
              >
                导出CSV
              </Button>
            </Box>
          )}
        </Box>
      </Container>
    </>
  )
}

export default App
