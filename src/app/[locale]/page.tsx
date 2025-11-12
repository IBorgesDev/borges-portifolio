"use client"

import Stars from "../components/Stars";
import BloomBackground from "../components/BloomBackground";
import GradientTitle from "../components/GradientTitle";
import GradientText from "../components/GradientText";
import GradientButton from "../components/GradientButton";
import ViewMoreLink from "../components/ViewMoreLink";
import FadeIn from "../components/FadeIn";
import ParallaxSection from "../components/ParallaxSection";
import Section from '../components/Section';
import Heading from '../components/Heading';
import Paragraph from '../components/Paragraph';
import GradientDivider from "../components/GradientDivider";
import ProjectsSlider, { Project } from "../components/ProjectsSlider";
import DollarSigns from "../components/DollarSigns";
import ContactForm from "../components/ContactForm";
import { useState } from "react";
import Modal from "../components/Modal";
import ProjectCard from "../components/ProjectsSlider/ProjectCard";
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import HeaderIcons from "../components/HeaderIcons";
import { Carousel, CarouselItem } from "@/components/ui/carousel";
import OrgsCarousel from "../components/OrgsCarousel";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useTranslations } from 'next-intl';

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const t = useTranslations('home');

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  return (
    <div className="w-full">
      <BloomBackground />
      <Stars numOfStars={150} />
      <main className="min-h-screen flex flex-col justify-center items-center relative z-10">
        <div className="absolute top-8 right-8 z-50">
          <LanguageSwitcher />
        </div>
        <HeaderIcons/>
        <GradientTitle>
          {t('title').split('\n').map((line, i) => (
            <span key={i}>
              {line}
              {i === 0 && <br />}
            </span>
          ))}
        </GradientTitle>
        <FadeIn duration={2.5}>
          <GradientText className="mt-6">
            {t('subtitle', { name: t('name') }).split('\n').map((line, i) => {
              const parts = line.split(t('name'));
              return (
                <span key={i}>
                  {parts[0]}
                  {parts.length > 1 && <span className="text-white font-semibold">{t('name')}</span>}
                  {parts[1]}
                  {i === 0 && <br />}
                </span>
              );
            })}
          </GradientText>
        </FadeIn>
        <FadeIn duration={1}>
          <GradientButton
            content={t('contactButton')}
            onClick={() => {
              const contactSection = document.getElementById("contact-section");
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
          />
        </FadeIn>
        <FadeIn duration={1.5}>
          <ViewMoreLink
            className="mt-12"
            sectionId="about-section"
          />
        </FadeIn>
        <Section id="orgs-section" className="flex flex-col gap-8  px-8 md:px-0">
          <GradientTitle>
            {t('orgsTitle')}
          </GradientTitle>
          <OrgsCarousel />
        </Section>
      </main>
  
      <ParallaxSection className="pt-48 px-0 md:px-16">
        <Section id="about-section" className="flex flex-col gap-48 items-center md:gap-0 md:flex-row justify-between px-8 md:px-0">
          <div className="flex flex-col gap-8">
            <Heading
              level={2}
              className="leading-tight">
              {t('about.title').split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}
            </Heading>
            <Paragraph className="text-xl bg-clip-text text-transparent bg-gradient-to-r from-[#A3A3A3] to-[#71717A] leading-relaxed">
              {t('about.description').split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i < t('about.description').split('\n').length - 1 && <br />}
                </span>
              ))}
            </Paragraph>
          </div>
          <DollarSigns />
        </Section>
        <Section id="services-section" className="flex flex-col gap-8 mt-48 px-8 md:px-0">
          <Heading level={2} className="py-1">
            {t('experience.title').split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i === 0 && <br />}
              </span>
            ))}
          </Heading>
          <ProjectsSlider
            onClick={handleProjectClick}
          />
          <GradientDivider
            className="my-24"
          />
        </Section>
        <Section id="contact-section" className="flex flex-col items-center gap-8 mt-12">
          <Heading level={2} className="py-1">
            {t('contact.title')}
          </Heading>
          <ContactForm />
        </Section>
      </ParallaxSection>
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}>
          {selectedProject && (
            <div>
              <ProjectCard
                title={selectedProject.title}
                description={selectedProject.description}
                tags={selectedProject.tags}
                techTags={selectedProject.techTags}
                imageSrc={selectedProject.imageSrc}
                imageAlt={selectedProject.imageAlt}
                redirect={selectedProject.redirect || "none"}
                disabled={!selectedProject.redirect}
              />
            </div>
          )}
      </Modal>
    </div>
  );
}


