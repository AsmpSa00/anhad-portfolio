import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { Container, Card, PageWrapper, theme } from '../styles/GlobalStyles';
import { IconType } from 'react-icons';
import { DiPython, DiReact, DiNodejs, DiMongodb, DiJavascript1 } from 'react-icons/di';
import { SiTypescript, SiTableau, SiTensorflow, SiSolidity, SiNextdotjs } from 'react-icons/si';
import { MdWork } from 'react-icons/md';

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

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;

  @media (max-width: ${theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const ProjectCard = styled(Card)`
  cursor: pointer;
  position: relative;
  overflow: hidden;
  
  &:hover {
    border-color: ${theme.colors.accent};
    box-shadow: 0 0 25px rgba(0, 123, 255, 0.4);
    transform: translateY(-4px);
  }
`;

const ProjectImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1rem;
  background: ${theme.colors.backgroundLight};
`;

const ProjectTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 600;
  color: ${theme.colors.text};
  margin-bottom: 0.5rem;
`;

const ProjectDescription = styled.p`
  font-size: 0.95rem;
  color: ${theme.colors.textSecondary};
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const TechIcons = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: flex-start;
  
  svg {
    font-size: 1.5rem;
    color: ${theme.colors.accent};
    
    &:hover {
      transform: scale(1.2);
      transition: transform 0.2s ease;
    }
  }
`;

const Portfolio: React.FC = () => {
  const navigate = useNavigate();

  const projects: {
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: IconType[];
  }[] = [
    {
      id: 'ai-chatbot',
      title: 'AI-Powered Restaurant Chatbot',
      description: 'An intelligent chatbot for restaurant ordering with natural language processing and machine learning capabilities.',
      image: '/images/projects/ai-chatbot.png',
      technologies: [DiPython, SiTensorflow, DiReact, DiNodejs],
    },
    {
      id: 'geospatial-software',
      title: 'Geospatial Data Visualization Platform',
      description: 'A comprehensive platform for analyzing and visualizing geographic data with interactive maps and dashboards.',
      image: '/images/projects/geospatial-platform.png',
      technologies: [DiPython, MdWork, SiTableau, DiReact],
    },
    {
      id: 'ecommerce-platform',
      title: 'E-Commerce Web Application',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.',
      image: '/images/projects/ecommerce.png',
      technologies: [DiReact, DiNodejs, DiMongodb, SiTypescript],
    },
    {
      id: 'blockchain-voting',
      title: 'Blockchain Voting System',
      description: 'Decentralized voting application built on Ethereum with smart contracts ensuring transparency and security.',
      image: '/images/projects/blockchain-voting.png',
      technologies: [SiSolidity, DiReact, DiJavascript1],
    },
    {
      id: 'task-manager',
      title: 'Project Management Dashboard',
      description: 'Collaborative project management tool with real-time updates, team collaboration, and progress tracking.',
      image: '/images/projects/task-manager.png',
      technologies: [SiNextdotjs, SiTypescript, DiMongodb],
    },
    {
      id: 'weather-app',
      title: 'Real-Time Weather Application',
      description: 'Modern weather application with location-based forecasts, interactive maps, and weather alerts.',
      image: '/images/projects/weather-app.png',
      technologies: [DiReact, SiTypescript, DiNodejs],
    },
    {
      id: 'data-analyzer',
      title: 'Business Intelligence Dashboard',
      description: 'Advanced analytics dashboard for business metrics with data visualization and predictive modeling.',
      image: '/images/projects/bi-dashboard.png',
      technologies: [DiPython, MdWork, SiTensorflow],
    },
    {
      id: 'social-platform',
      title: 'Social Media Platform',
      description: 'Full-featured social networking platform with real-time messaging, content sharing, and user engagement.',
      image: '/images/projects/social-platform.png',
      technologies: [DiReact, DiNodejs, DiMongodb, SiTypescript],
    },
  ];

  const handleCardClick = (id: string) => {
    navigate(`/portfolio/${id}`);
  };

  return (
    <PageWrapper>
      <Container>
        <PageTitle>Portfolio</PageTitle>
        <PageSubtitle>
          A collection of projects showcasing my skills in web development, data analysis, and emerging technologies.
        </PageSubtitle>
        
        <ProjectsGrid>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              hoverable
              onClick={() => handleCardClick(project.id)}
            >
              <ProjectImage 
                src={project.image} 
                alt={project.title}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x200/1e1e1e/007bff?text=Project+Image';
                }}
              />
              <ProjectTitle>{project.title}</ProjectTitle>
              <ProjectDescription>{project.description}</ProjectDescription>
              <TechIcons>
                {project.technologies.map((TechIcon, index) => {
                  const Icon = TechIcon as React.ComponentType<any>;
                  return <Icon key={index} />;
                })}
              </TechIcons>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      </Container>
    </PageWrapper>
  );
};

export default Portfolio;
