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

const EducationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;

  @media (max-width: ${theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const EducationCard = styled(Card)`
  cursor: pointer;
`;

const Institution = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  color: ${theme.colors.accent};
  margin-bottom: 0.5rem;
`;

const Degree = styled.h4`
  font-size: 1.1rem;
  font-weight: 500;
  color: ${theme.colors.text};
  margin-bottom: 0.5rem;
`;

const Date = styled.p`
  font-size: 0.9rem;
  color: ${theme.colors.textSecondary};
  margin-bottom: 1rem;
`;

const Description = styled.p`
  font-size: 0.95rem;
  color: ${theme.colors.textSecondary};
  line-height: 1.6;
`;

const Education: React.FC = () => {
  const navigate = useNavigate();

  const educationData = [
    {
      id: 'azure-fundamentals',
      institution: 'Microsoft',
      degree: 'Azure Fundamentals (AZ-900)',
      date: '2024',
      description: 'Cloud concepts, Azure services, security, privacy, compliance, and trust.',
    },
    {
      id: 'python-data-science',
      institution: 'University of Michigan',
      degree: 'Applied Data Science with Python Specialization',
      date: '2023',
      description: 'Introduction to Data Science, Applied Plotting, Charting & Data Representation, Applied Machine Learning.',
    },
    {
      id: 'react-certification',
      institution: 'Meta',
      degree: 'React Native Specialization',
      date: '2023',
      description: 'Building cross-platform mobile applications with React Native.',
    },
    {
      id: 'aws-cloud',
      institution: 'Amazon Web Services',
      degree: 'AWS Cloud Practitioner',
      date: '2024',
      description: 'Cloud fundamentals, AWS services, security, architecture, and pricing.',
    },
    {
      id: 'power-bi',
      institution: 'Microsoft',
      degree: 'Power BI Data Analyst Associate',
      date: '2023',
      description: 'Data modeling, visualization, and business intelligence with Power BI.',
    },
    {
      id: 'bachelor-degree',
      institution: 'Your University',
      degree: 'Bachelor of Science in Computer Science',
      date: '2020-2024',
      description: 'Computer Science fundamentals, algorithms, data structures, and software engineering.',
    },
  ];

  const handleCardClick = (id: string) => {
    navigate(`/education/${id}`);
  };

  return (
    <PageWrapper>
      <Container>
        <PageTitle>Education</PageTitle>
        <PageSubtitle>
          My academic journey and professional certifications that have shaped my technical expertise.
        </PageSubtitle>
        
        <EducationGrid>
          {educationData.map((edu) => (
            <EducationCard
              key={edu.id}
              hoverable
              onClick={() => handleCardClick(edu.id)}
            >
              <Institution>{edu.institution}</Institution>
              <Degree>{edu.degree}</Degree>
              <Date>{edu.date}</Date>
              <Description>{edu.description}</Description>
            </EducationCard>
          ))}
        </EducationGrid>
      </Container>
    </PageWrapper>
  );
};

export default Education;
