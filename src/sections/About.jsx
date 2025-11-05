import { Box, Paper, Stack, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import SectionHeader from '../components/SectionHeader';

export default function About() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 8 },
        background:
          'linear-gradient(135deg, rgba(33,150,243,0.05) 0%, rgba(13,71,161,0.02) 100%)',
      }}
    >
      <SectionHeader title="About" subtitle="Who I am and what I enjoy" />
      <Grid container spacing={4} alignItems="stretch">
        <Grid item xs={12}>
          <Paper
            elevation={4}
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: 4,
              backgroundColor: 'background.paper',
            }}
          >
            <Typography variant="h6" gutterBottom>
              Software Developer
            </Typography>
            <Typography color="text.secondary">
              Passionate about creating efficient, reliable, and user-friendly applications.
              I focus on clean code, scalable systems, and delivering smooth user experiences.
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            elevation={3}
            sx={{
              p: 3,
              height: '100%',
              borderTop: '4px solid',
              borderColor: 'primary.main',
              borderRadius: 3,
            }}
          >
            <Typography variant="overline" color="primary">
              Location
            </Typography>
            <Typography variant="h6">Andhra Pradesh, India</Typography>
            <Typography color="text.secondary">Remote-friendly</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            elevation={3}
            sx={{
              p: 3,
              height: '100%',
              borderTop: '4px solid',
              borderColor: 'primary.main',
              borderRadius: 3,
            }}
          >
            <Typography variant="overline" color="primary">
              Availability
            </Typography>
            <Typography variant="h6">Open to opportunities</Typography>
            <Typography color="text.secondary">Internships · Full-time</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            elevation={3}
            sx={{
              p: 3,
              height: '100%',
              borderTop: '4px solid',
              borderColor: 'primary.main',
              borderRadius: 3,
            }}
          >
            <Typography variant="overline" color="primary">
              Languages
            </Typography>
            <Typography variant="h6">English, Hindi</Typography>
            <Typography color="text.secondary">Clear communicator</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
