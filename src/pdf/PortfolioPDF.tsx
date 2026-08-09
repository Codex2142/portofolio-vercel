import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer'
import type { Profile, Experience, Skill, Project } from '@/types'

const styles = StyleSheet.create({
  page: {
    fontSize: 10,
    padding: 40,
    lineHeight: 1.4,
    color: '#111827',
  },
  header: {
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 11,
    color: '#2563EB',
    marginBottom: 6,
  },
  contact: {
    fontSize: 9,
    color: '#6B7280',
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  experience: {
    marginBottom: 10,
  },
  experienceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  experienceTitle: {
    fontWeight: 'bold',
    fontSize: 10,
  },
  experienceDate: {
    fontSize: 9,
    color: '#6B7280',
  },
  experienceCompany: {
    fontSize: 9,
    color: '#2563EB',
    marginBottom: 3,
  },
  experienceDescription: {
    fontSize: 9,
    color: '#374151',
    marginBottom: 4,
  },
  bullet: {
    fontSize: 9,
    marginLeft: 10,
    marginBottom: 2,
    color: '#374151',
  },
  skills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  skillCategory: {
    marginRight: 15,
    marginBottom: 8,
  },
  skillCategoryTitle: {
    fontSize: 9,
    fontWeight: 'bold',
    marginBottom: 3,
  },
  skillItem: {
    fontSize: 8,
    color: '#6B7280',
  },
  project: {
    marginBottom: 12,
    pageBreakInside: 'avoid',
  },
  projectTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  projectTech: {
    fontSize: 8,
    color: '#2563EB',
    marginBottom: 3,
  },
  projectDescription: {
    fontSize: 9,
    color: '#374151',
  },
})

export interface PdfLabels {
  summary: string
  experience: string
  skills: string
  projects: string
  contact: string
  present: string
}

interface PortfolioPDFProps {
  profile: Profile
  experiences: Experience[]
  skills: Skill[]
  projects?: Project[]
  labels: PdfLabels
}

export function PortfolioPDF({ profile, experiences, skills, projects, labels }: PortfolioPDFProps) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.title}>{profile.title.join(' • ')}</Text>
          <Text style={styles.contact}>
            {profile.phone} |
            {profile.email} | {profile.location}
            {profile.social.github ? ` | ${profile.social.github}` : ''}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{labels.summary}</Text>
          <Text style={styles.experienceDescription}>{profile.summary}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{labels.experience}</Text>
          {experiences.map((exp) => (
            <View key={exp.id} style={styles.experience}>
              <View style={styles.experienceHeader}>
                <Text style={styles.experienceTitle}>{exp.position}</Text>
                <Text style={styles.experienceDate}>
                  {exp.startDate} - {exp.current ? labels.present : exp.endDate}
                </Text>
              </View>
              <Text style={styles.experienceCompany}>{exp.company} • {exp.location}</Text>
              <Text style={styles.experienceDescription}>{exp.description}</Text>
              {exp.achievements.slice(0, 3).map((achievement, i) => (
                <Text key={i} style={styles.bullet}>
                  • {achievement}
                </Text>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{labels.skills}</Text>
          <View style={styles.skills}>
            {skills.slice(0, 4).map((skillCategory) => (
              <View key={skillCategory.category} style={styles.skillCategory}>
                <Text style={styles.skillCategoryTitle}>{skillCategory.category}</Text>
                <Text style={styles.skillItem}>
                  {skillCategory.items.map((item) => item.name).join(', ')}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {projects && projects.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{labels.projects}</Text>
            {projects.slice(0, 3).map((project) => (
              <View key={project.slug} style={styles.project}>
                <Text style={styles.projectTitle}>{project.title}</Text>
                <Text style={styles.projectTech}>
                  {project.technologies.map((t) => t.name).join(', ')}
                </Text>
                <Text style={styles.projectDescription}>{project.shortDescription}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{labels.contact}</Text>
          <Text style={styles.experienceDescription}>
            {profile.email} | {profile.location}
            {profile.social.github ? ` | ${profile.social.github}` : ''}
          </Text>
        </View>
      </Page>
    </Document>
  )
}
