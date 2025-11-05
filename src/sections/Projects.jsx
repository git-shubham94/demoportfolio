import { useMemo, useState } from 'react';
import { Box, Chip, Stack } from '@mui/material';
import Grid from '@mui/material/Grid';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import { projects, projectTags } from '../data/projects';

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((p) => p.tags.includes(filter));
  }, [filter]);

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 8 },
        background:
          'linear-gradient(135deg, rgba(33,150,243,0.05) 0%, rgba(13,71,161,0.02) 100%)',
      }}
    >
      <SectionHeader
        title="Projects"
        subtitle="Problem → Approach → Outcome"
      />

      <Stack
        direction="row"
        spacing={1.5}
        useFlexGap
        flexWrap="wrap"
        justifyContent="center"
        sx={{ mb: 4 }}
      >
        {projectTags.map((t) => (
          <Chip
            key={t}
            label={t}
            clickable
            color={t === filter ? 'primary' : 'default'}
            onClick={() => setFilter(t)}
            sx={{
              fontWeight: t === filter ? 600 : 400,
              px: 1.5,
              py: 0.5,
            }}
          />
        ))}
      </Stack>

      <Grid container spacing={4}>
        {filtered.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <ProjectCard project={p} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
