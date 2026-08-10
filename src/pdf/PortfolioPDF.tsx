import { Document, Page, Text, View, StyleSheet, Link } from '@react-pdf/renderer'
import type { Profile, Experience, Skill, Publication, Education, Project } from '@/types'

const styles = StyleSheet.create({
  page: {
    fontSize: 10,
    padding: 40,
    lineHeight: 1.4,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#94A3B8',
    paddingBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 11,
    color: '#1D4ED8',
    marginBottom: 6,
  },
  contact: {
    fontSize: 9,
    color: '#334155',
  },
  section: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
    paddingBottom: 3,
  },
  paragraph: {
    fontSize: 9,
    color: '#1F2937',
    marginBottom: 4,
  },
  bullet: {
    fontSize: 9,
    color: '#1F2937',
    marginLeft: 10,
    marginBottom: 2,
  },
  experience: {
    marginBottom: 9,
  },
  experienceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  experienceTitle: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  experienceDate: {
    fontSize: 9,
    color: '#475569',
  },
  experienceCompany: {
    fontSize: 9,
    color: '#1D4ED8',
    marginBottom: 2,
  },
  skillsSection: {
    marginBottom: 6,
  },
  skillsHeader: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  skillsBody: {
    fontSize: 9,
    color: '#1F2937',
  },
  project: {
    marginBottom: 10,
  },
  projectTitle: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  projectMeta: {
    fontSize: 9,
    color: '#1D4ED8',
    marginTop: 1,
    marginBottom: 2,
  },
  projectTech: {
    fontSize: 9,
    color: '#334155',
    marginBottom: 3,
  },
  projectLink: {
    fontSize: 9,
    color: '#1D4ED8',
  },
  nda: {
    fontSize: 9,
    color: '#475569',
    fontStyle: 'italic',
  },
  pub: {
    marginBottom: 8,
  },
  pubTitle: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  pubMeta: {
    fontSize: 9,
    color: '#475569',
    marginBottom: 2,
  },
  pubDesc: {
    fontSize: 9,
    color: '#1F2937',
  },
  eduTitle: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  eduMeta: {
    fontSize: 9,
    color: '#1D4ED8',
    marginBottom: 2,
  },
  eduDesc: {
    fontSize: 9,
    color: '#1F2937',
  },
  contactLine: {
    fontSize: 9,
    color: '#1F2937',
    marginBottom: 2,
  },
})

export interface PdfLabels {
  summary: string
  skills: string
  projects: string
  publications: string
  education: string
  experience: string
  contact: string
  present: string
  ndaNotice: string
  roleLabel: string
  techLabel: string
  keyFeatures: string
}

interface PortfolioPDFProps {
  profile: Profile
  experiences: Experience[]
  skills: Skill[]
  publications: Publication[]
  education: Education[]
  projects: Project[]
  labels: PdfLabels
}

function plain(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, '$1')
}

function PublicProject({ project, labels }: { project: Project; labels: PdfLabels }) {
  const { content } = project
  const objectives = content.objectives.slice(0, 3)
  const features = content.features.slice(0, 3).map((f) => f.title)
  const tech = project.technologies.map((t) => t.name).join(', ')

  return (
    <View style={styles.project}>
      <Text style={styles.projectTitle}>
        {project.title}
        {project.endDate ? `  (${project.startDate} - ${project.endDate})` : ''}
      </Text>
      {project.role && <Text style={styles.projectMeta}>{labels.roleLabel}: {project.role}</Text>}
      {tech && <Text style={styles.projectTech}>{labels.techLabel}: {tech}</Text>}

      {content.overview && <Text style={styles.paragraph}>{plain(content.overview)}</Text>}

      {objectives.length > 0 && (
        <View wrap={false}>
          {objectives.map((obj, i) => (
            <Text key={i} style={styles.bullet}>• {plain(obj)}</Text>
          ))}
        </View>
      )}

      {features.length > 0 && (
        <Text style={styles.bullet}>
          {labels.keyFeatures}: {features.map(plain).join(' · ')}
        </Text>
      )}

      {content.result && <Text style={styles.bullet}>✓ {plain(content.result)}</Text>}

      {project.links.github && (
        <Text style={styles.projectTech}>
          GitHub: <Link style={styles.projectLink} src={project.links.github}>repository</Link>
        </Text>
      )}
      {project.links.demo && (
        <Text style={styles.projectTech}>
          Demo: <Link style={styles.projectLink} src={project.links.demo}>demo link</Link>
        </Text>
      )}
    </View>
  )
}

function NDAProject({ project, labels }: { project: Project; labels: PdfLabels }) {
  const tech = project.technologies.map((t) => t.name).join(', ')
  return (
    <View wrap={false} style={styles.project}>
      <Text style={styles.projectTitle}>{project.title}</Text>
      {project.role && <Text style={styles.projectMeta}>{labels.roleLabel}: {project.role}</Text>}
      {tech && <Text style={styles.projectTech}>{labels.techLabel}: {tech}</Text>}
      <Text style={styles.nda}>{labels.ndaNotice}</Text>
    </View>
  )
}

export function PortfolioPDF({
  profile,
  experiences,
  skills,
  publications,
  education,
  projects,
  labels,
}: PortfolioPDFProps) {
  const resumeProjects = projects.filter((p) => p.status === 'completed')
  const website = profile.social.website ?? 'https://akbar-sadat.site'

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.title}>{profile.title.join(' · ')}</Text>
          <Text style={styles.contact}>
            {[profile.phone, profile.email, profile.location].filter(Boolean).join(' | ')}
          </Text>
          <Text style={styles.contact}>{website}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{labels.summary}</Text>
          <Text style={styles.paragraph}>{profile.summary}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{labels.skills}</Text>
          {skills.map((category) => (
            <View key={category.category} wrap={false} style={styles.skillsSection}>
              <Text style={styles.skillsHeader}>{category.category}: </Text>
              <Text style={styles.skillsBody}>
                {category.items.map((item) => item.name).join(', ')}
              </Text>
            </View>
          ))}
        </View>

        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{labels.education}</Text>
            {education.map((edu) => (
              <View key={edu.id} wrap={false} style={styles.pub}>
                <Text style={styles.eduTitle}>{edu.institution}</Text>
                <Text style={styles.eduMeta}>{edu.field}</Text>
                <Text style={styles.eduDesc}>{edu.description}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{labels.experience}</Text>
          {experiences.map((exp) => (
            <View key={exp.id} wrap={false} style={styles.experience}>
              <View style={styles.experienceHeader}>
                <Text style={styles.experienceTitle}>{exp.position}</Text>
                <Text style={styles.experienceDate}>
                  {exp.startDate} - {exp.current ? labels.present : exp.endDate}
                </Text>
              </View>
              <Text style={styles.experienceCompany}>{exp.company} · {exp.location}</Text>
              <Text style={styles.paragraph}>{exp.description}</Text>
              {exp.achievements.slice(0, 3).map((achievement, i) => (
                <Text key={i} style={styles.bullet}>• {achievement}</Text>
              ))}
            </View>
          ))}
        </View>

        {resumeProjects.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{labels.projects}</Text>
            {resumeProjects.map((project) =>
              project.isNDA ? (
                <NDAProject key={project.slug} project={project} labels={labels} />
              ) : (
                <PublicProject key={project.slug} project={project} labels={labels} />
              )
            )}
          </View>
        )}

        {publications.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{labels.publications}</Text>
            {publications.map((pub) => (
              <View key={pub.id} wrap={false} style={styles.pub}>
                <Text style={styles.pubTitle}>{pub.title}</Text>
                <Text style={styles.pubMeta}>
                  {[pub.platform, pub.date, pub.status].filter(Boolean).join(' · ')}
                </Text>
                {pub.description && <Text style={styles.pubDesc}>{pub.description}</Text>}
                {(pub.doi || pub.url) && (
                  <Text style={styles.pubMeta}>
                    DOI: <Link style={styles.projectLink} src={pub.doi || pub.url || ''}>{pub.doi || pub.url}</Link>
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{labels.contact}</Text>
          <Text style={styles.contactLine}>Email: <Link style={styles.projectLink} src={`mailto:${profile.email}`}>{profile.email}</Link></Text>
          {profile.phone && <Text style={styles.contactLine}>Phone: <Link style={styles.projectLink} src={`tel:${profile.phone}`}>{profile.phone}</Link></Text>}
          <Text style={styles.contactLine}>Location: {profile.location}</Text>
          {profile.social.github && <Text style={styles.contactLine}>GitHub: <Link style={styles.projectLink} src={profile.social.github}>{profile.social.github}</Link></Text>}
          {profile.social.linkedin && <Text style={styles.contactLine}>LinkedIn: <Link style={styles.projectLink} src={profile.social.linkedin}>{profile.social.linkedin}</Link></Text>}
          <Text style={styles.contactLine}>Portfolio: <Link style={styles.projectLink} src={website}>{website}</Link></Text>
        </View>
      </Page>
    </Document>
  )
}