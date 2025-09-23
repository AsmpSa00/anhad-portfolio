import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Container, PageWrapper, Card, theme } from '../styles/GlobalStyles';

const PageTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 1rem;
  color: ${theme.colors.text};

  @media (max-width: ${theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`;

const PageSubtitle = styled.p`
  font-size: 1.2rem;
  color: ${theme.colors.textSecondary};
  text-align: center;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const ExperienceGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-bottom: 2rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`;

const ExperienceCard = styled(Card)`
  cursor: pointer;
`;

const Company = styled.h3`
  font-size: 1.4rem;
  font-weight: 600;
  color: ${theme.colors.accent};
  margin-bottom: 0.5rem;
`;

const Role = styled.h4`
  font-size: 1.2rem;
  font-weight: 500;
  color: ${theme.colors.text};
  margin-bottom: 0.5rem;
`;

const Period = styled.p`
  font-size: 0.9rem;
  color: ${theme.colors.textSecondary};
  margin-bottom: 1rem;
`;

const Description = styled.p`
  font-size: 0.95rem;
  color: ${theme.colors.textSecondary};
  line-height: 1.6;
`;

const Experience: React.FC = () => {
  const navigate = useNavigate();

  const experienceData = [
    {
      id: 'needpedia',
      company: 'NEEDPEDIA',
      role: 'Developer',
      period: 'May 2023 - Present',
      description: 'Full-stack development focusing on web applications, API integration, and database management. Working with modern technologies to deliver scalable solutions.',
    },
    {
      id: 'igeo-consultants',
      company: 'IGEO Consultants',
      role: 'Data Analyst',
      period: 'January 2023 - April 2023',
      description: 'Geospatial data analysis and visualization using advanced tools. Created insights from geographic data to support decision-making processes.',
    },
    {
      id: 'freelance-developer',
      company: 'Freelance',
      role: 'Web Developer',
      period: 'June 2022 - December 2022',
      description: 'Independent web development projects for small businesses and startups. Specialized in responsive design and modern web technologies.',
    },
    {
      id: 'tech-intern',
      company: 'Tech Solutions Inc.',
      role: 'Software Engineering Intern',
      period: 'Summer 2022',
      description: 'Summer internship focusing on software development best practices, version control, and collaborative development in an agile environment.',
    },
  ];

  const handleCardClick = (id: string) => {
    navigate(`/experience/${id}`);
  };

  return (
    <PageWrapper>
      <Container>
        <PageTitle>Experience</PageTitle>
        <PageSubtitle>
          My professional journey and the roles that have shaped my career in technology.
        </PageSubtitle>
        
        <ExperienceGrid>
          {experienceData.map((exp) => (
            <ExperienceCard
              key={exp.id}
              hoverable
              onClick={() => handleCardClick(exp.id)}
            >
              <Company>{exp.company}</Company>
              <Role>{exp.role}</Role>
              <Period>{exp.period}</Period>
              <Description>{exp.description}</Description>
            </ExperienceCard>
          ))}
        </ExperienceGrid>
      </Container>
    </PageWrapper>
  );
};

export default Experience;
