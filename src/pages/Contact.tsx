import React, { useState } from 'react';
import styled from 'styled-components';
import { Container, PageWrapper, Card, Button, theme } from '../styles/GlobalStyles';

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
  margin-bottom: 4rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-bottom: 2rem;

  @media (max-width: ${theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const Section = styled.section``;

const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: 600;
  color: ${theme.colors.text};
  margin-bottom: 2rem;
  text-align: center;
`;

const ResumePreview = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const ResumeImage = styled.img`
  width: 100%;
  max-width: 400px;
  height: auto;
  border-radius: 12px;
  border: 2px solid ${theme.colors.border};
  margin-bottom: 1.5rem;
  background: ${theme.colors.cardBackground};
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
`;

const DownloadButton = styled(Button)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
`;

const ContactInfo = styled.div`
  margin-bottom: 2rem;
  text-align: center;
`;

const ContactItem = styled.div`
  margin-bottom: 1rem;
  
  strong {
    color: ${theme.colors.accent};
    display: block;
    margin-bottom: 0.25rem;
  }
  
  span {
    color: ${theme.colors.textSecondary};
    font-size: 1.1rem;
  }
  
  a {
    color: ${theme.colors.accent};
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const ContactForm = styled(Card)`
  max-width: 500px;
  margin: 0 auto;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: ${theme.colors.text};
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid ${theme.colors.border};
  border-radius: 8px;
  background: ${theme.colors.backgroundLight};
  color: ${theme.colors.text};
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.accent};
  }
  
  &::placeholder {
    color: ${theme.colors.textSecondary};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid ${theme.colors.border};
  border-radius: 8px;
  background: ${theme.colors.backgroundLight};
  color: ${theme.colors.text};
  font-size: 1rem;
  font-family: inherit;
  min-height: 120px;
  resize: vertical;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.accent};
  }
  
  &::placeholder {
    color: ${theme.colors.textSecondary};
  }
`;

const SubmitButton = styled(Button)`
  width: 100%;
`;

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ email: '', message: '' });
  };

  const handleDownloadResume = () => {
    // In a real application, you would link to your actual resume PDF
    const resumeUrl = '/resume/anhad-chawla-resume.pdf';
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'Anhad_Chawla_Resume.pdf';
    link.click();
  };

  return (
    <PageWrapper>
      <Container>
        <PageTitle>Let's Connect</PageTitle>
        <PageSubtitle>
          Ready to collaborate on exciting projects or discuss opportunities? 
          Let's connect and build something amazing together.
        </PageSubtitle>

        <ContentGrid>
          <Section>
            <SectionTitle>My Resume</SectionTitle>
            <ResumePreview>
              <ResumeImage
                src="/images/resume/resume-preview.png"
                alt="Anhad Chawla Resume Preview"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x500/1e1e1e/007bff?text=Resume+Preview';
                }}
              />
              <DownloadButton
                variant="primary"
                onClick={handleDownloadResume}
              >
                📄 Download Resume
              </DownloadButton>
            </ResumePreview>

            <ContactInfo>
              <ContactItem>
                <strong>Email</strong>
                <span>
                  <a href="mailto:anhad@example.com">anhad@example.com</a>
                </span>
              </ContactItem>
              <ContactItem>
                <strong>Phone</strong>
                <span>
                  <a href="tel:+1234567890">+1 (234) 567-8900</a>
                </span>
              </ContactItem>
              <ContactItem>
                <strong>LinkedIn</strong>
                <span>
                  <a 
                    href="https://linkedin.com/in/anhadchawla" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    linkedin.com/in/anhadchawla
                  </a>
                </span>
              </ContactItem>
              <ContactItem>
                <strong>GitHub</strong>
                <span>
                  <a 
                    href="https://github.com/anhadchawla" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    github.com/anhadchawla
                  </a>
                </span>
              </ContactItem>
            </ContactInfo>
          </Section>

          <Section>
            <SectionTitle>Contact Me</SectionTitle>
            <ContactForm>
              <form onSubmit={handleSubmit}>
                <FormGroup>
                  <Label htmlFor="email">Your Email *</Label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="message">Message *</Label>
                  <TextArea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project or just say hello!"
                    required
                  />
                </FormGroup>

                <SubmitButton type="submit" variant="primary">
                  Send Message 🚀
                </SubmitButton>
              </form>
            </ContactForm>
          </Section>
        </ContentGrid>
      </Container>
    </PageWrapper>
  );
};

export default Contact;
