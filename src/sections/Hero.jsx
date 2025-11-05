import { Box, Button, Chip, Stack, Typography, Paper } from '@mui/material';

export default function Hero() {
  return (
    <Box component="section" sx={{ py: { xs: 6, md: 10 } }}>
      <Paper
        elevation={6}
        sx={{
          px: { xs: 3, md: 6 },
          py: { xs: 5, md: 7 },
          mx: 'auto',
          maxWidth: 900,
          borderRadius: 5,
          background:
            'linear-gradient(135deg, rgba(33,150,243,0.10) 0%, rgba(25,118,210,0.05) 40%, rgba(13,71,161,0.02) 100%)',
          backdropFilter: 'blur(4px)',
          textAlign: 'center',
        }}
      >
        <Stack spacing={3} alignItems="center">
          <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
            <img
              src="/shubham.jpg" // ✅ Correct path from public folder
              alt="Shubham Kumar"
              style={{
                width: 130,
                height: 130,
                borderRadius: '50%',
                objectFit: 'cover',
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
              }}
            />
          </Box>

          <Typography variant="h3" fontWeight={600}>
            Shubham Kumar
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Software Developer | Problem Solver
          </Typography>

          <Typography maxWidth={720} color="text.secondary">
            Passionate about crafting elegant, efficient, and scalable software.
            I love turning ideas into digital experiences that inspire and perform flawlessly.
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            flexWrap="wrap"
            justifyContent="center"
          >
            <Chip color="primary" label="Frontend" />
            <Chip variant="outlined" label="Backend" />
            <Chip variant="outlined" label="System Design" />
            <Chip variant="outlined" label="Cloud" />
          </Stack>

          <Stack direction="row" spacing={2} justifyContent="center">
            <Button variant="contained" color="primary" href="/contact">
              Get in Touch
            </Button>
            <Button variant="outlined" href="/projects">
              View Projects
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
