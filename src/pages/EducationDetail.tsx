import React from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';
import { Container, PageWrapper, Button, theme } from '../styles/GlobalStyles';

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 2rem;
  color: ${theme.colors.accent};
  font-weight: 500;
  
  &:hover {
    color: ${theme.colors.accentHover};
  }
`;

const DetailContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const Institution = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${theme.colors.accent};
  margin-bottom: 0.5rem;

  @media (max-width: ${theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`;

const Degree = styled.h2`
  font-size: 1.8rem;
  font-weight: 500;
  color: ${theme.colors.text};
  margin-bottom: 1rem;

  @media (max-width: ${theme.breakpoints.mobile}) {
    font-size: 1.4rem;
  }
`;

const Date = styled.p`
  font-size: 1.1rem;
  color: ${theme.colors.textSecondary};
  margin-bottom: 2rem;
`;

const CertificateImage = styled.img`
  width: 100%;
  max-width: 600px;
  height: auto;
  border-radius: 12px;
  border: 2px solid ${theme.colors.border};
  margin: 2rem 0;
  display: block;
  margin-left: auto;
  margin-right: auto;
  background: ${theme.colors.cardBackground};
`;

const Description = styled.div`
  font-size: 1.1rem;
  line-height: 1.8;
  color: ${theme.colors.textSecondary};
  margin-bottom: 2rem;
  
  p {
    margin-bottom: 1rem;
  }
  
  ul {
    margin-left: 1.5rem;
    margin-bottom: 1rem;
    
    li {
      margin-bottom: 0.5rem;
    }
  }
`;

const EducationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  // Education data - in a real app, this would come from an API or context
  const educationData: Record<string, any> = {
    'azure-fundamentals': {
      institution: 'Microsoft',
      degree: 'Azure Fundamentals (AZ-900)',
      date: 'Completed: March 2024',
      certificateImage: '/images/certificates/azure-fundamentals.png', // Placeholder path
      description: `
        <p>The Microsoft Azure Fundamentals certification validates my foundational knowledge of cloud services and how those services are provided with Microsoft Azure.</p>
        
        <p>Key areas covered include:</p>
        <ul>
          <li>Cloud concepts and Azure core services</li>
          <li>Azure pricing, support, and service level agreements</li>
          <li>Security, privacy, compliance, and trust</li>
          <li>Azure management and governance</li>
        </ul>
        
        <p>This certification has provided me with a solid foundation in cloud computing and Microsoft Azure services, enabling me to contribute effectively to cloud-based projects and understand the fundamental concepts of cloud infrastructure.</p>
      `,
    },
    'python-data-science': {
      institution: 'University of Michigan',
      degree: 'Applied Data Science with Python Specialization',
      date: 'Completed: September 2023',
      certificateImage: '/images/certificates/python-data-science.png', // Placeholder path
      description: `
        <p>A comprehensive specialization covering the essential tools and techniques for data science using Python programming language.</p>
        
        <p>The specialization included:</p>
        <ul>
          <li>Introduction to Data Science in Python</li>
          <li>Applied Plotting, Charting & Data Representation in Python</li>
          <li>Applied Machine Learning in Python</li>
          <li>Applied Text Mining in Python</li>
          <li>Applied Social Network Analysis in Python</li>
        </ul>
        
        <p>Through hands-on projects and assignments, I gained practical experience with pandas, matplotlib, scikit-learn, and other essential Python libraries for data analysis and machine learning.</p>
      `,
    },
    'react-certification': {
      institution: 'Meta',
      degree: 'React Native Specialization',
      date: 'Completed: July 2023',
      certificateImage: '/images/certificates/react-native.png', // Placeholder path
      description: `
        <p>An intensive program focused on building cross-platform mobile applications using React Native framework.</p>
        
        <p>Core topics covered:</p>
        <ul>
          <li>React Native fundamentals and component architecture</li>
          <li>Navigation and state management</li>
          <li>Working with APIs and external data</li>
          <li>Platform-specific features and native modules</li>
          <li>Performance optimization and testing</li>
        </ul>
        
        <p>This specialization equipped me with the skills to develop efficient, user-friendly mobile applications that work seamlessly across iOS and Android platforms.</p>
      `,
    },
    'aws-cloud': {
      institution: 'Amazon Web Services',
      degree: 'AWS Cloud Practitioner',
      date: 'Completed: January 2024',
      certificateImage: '/images/certificates/aws-cloud-practitioner.png', // Placeholder path
      description: `
        <p>The AWS Cloud Practitioner certification validates my overall understanding of the AWS Cloud platform and demonstrates cloud fluency and foundational AWS knowledge.</p>
        
        <p>Key knowledge areas:</p>
        <ul>
          <li>AWS Cloud concepts and value proposition</li>
          <li>AWS services for compute, networking, storage, and databases</li>
          <li>AWS security and compliance</li>
          <li>AWS pricing, billing, and support models</li>
        </ul>
        
        <p>This certification has strengthened my understanding of cloud computing principles and AWS services, enabling me to make informed decisions about cloud architecture and implementation.</p>
      `,
    },
    'power-bi': {
      institution: 'Microsoft',
      degree: 'Power BI Data Analyst Associate',
      date: 'Completed: November 2023',
      certificateImage: '/images/certificates/power-bi.png', // Placeholder path
      description: `
        <p>This certification validates my skills in using Microsoft Power BI to help businesses make data-driven decisions through effective data visualization and business intelligence.</p>
        
        <p>Skills demonstrated:</p>
        <ul>
          <li>Data preparation and modeling</li>
          <li>Data visualization and reporting</li>
          <li>Deploying and maintaining assets</li>
          <li>Working with workspaces and datasets</li>
          <li>Implementing security and governance</li>
        </ul>
        
        <p>Through this certification, I've developed expertise in transforming raw data into meaningful insights and creating compelling dashboards that drive business decisions.</p>
      `,
    },
    'bachelor-degree': {
      institution: 'Your University',
      degree: 'Bachelor of Science in Computer Science',
      date: '2020-2024',
      certificateImage: '/images/certificates/bachelor-degree.png', // Placeholder path
      description: `
        <p>A comprehensive four-year program that provided me with a strong foundation in computer science principles, software engineering, and technology innovation.</p>
        
        <p>Core curriculum included:</p>
        <ul>
          <li>Data Structures and Algorithms</li>
          <li>Object-Oriented Programming</li>
          <li>Database Systems</li>
          <li>Computer Networks</li>
          <li>Software Engineering</li>
          <li>Artificial Intelligence and Machine Learning</li>
          <li>Web Development</li>
          <li>Mobile Application Development</li>
        </ul>
        
        <p>My academic experience was enriched by practical projects, internships, and collaborative work that prepared me for real-world challenges in the technology industry.</p>
      `,
    },
  };

  const education = educationData[id || ''];

  if (!education) {
    return (
      <PageWrapper>
        <Container>
          <DetailContainer>
            <BackButton to="/education">← Back to Education</BackButton>
            <h1>Education not found</h1>
            <p>The requested education detail could not be found.</p>
          </DetailContainer>
        </Container>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <Container>
        <DetailContainer>
          <BackButton to="/education">← Back to Education</BackButton>
          
          <Institution>{education.institution}</Institution>
          <Degree>{education.degree}</Degree>
          <Date>{education.date}</Date>
          
          <CertificateImage 
            src={education.certificateImage} 
            alt={`${education.degree} Certificate`}
            onError={(e) => {
              // Fallback to placeholder if image doesn't exist
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/600x400/1e1e1e/007bff?text=Certificate+Placeholder';
            }}
          />
          
          <Description dangerouslySetInnerHTML={{ __html: education.description }} />
        </DetailContainer>
      </Container>
    </PageWrapper>
  );
};

export default EducationDetail;
