import type { ProjectMeta } from '@/types'

export const schoolTimetablingProject: ProjectMeta = {
  slug: 'school-timetabling-optimization',
  title: 'School Timetabling Optimization',
  status: 'completed',
  featured: true,
  isNDA: true,
  role: 'Researcher & Algorithm Developer',
  thumbnail: '/images/projects/school-timetabling/optimization-pipeline.png',
  images: [
    '/images/projects/school-timetabling/optimization-pipeline.png',
    '/images/projects/school-timetabling/final-constraint-result.png',
    '/images/projects/school-timetabling/fitness-convergence.png',
    '/images/projects/school-timetabling/improvement-result.png',
  ],
  startDate: '2025-09',
  endDate: '2026-07',
  category: 'ai-ml',
  technologies: [
    { name: 'Python', category: 'language' },
    { name: 'Numpy', category: 'library' },
    { name: 'Pandas', category: 'library' }
  ],
  links: {
    github: '',
    demo: '',
  },
  contentKey: 'projects.content.school-timetabling',
  sections: [
    'objectives',
    'features',
    'codeSnippet',
    'challenges',
    'lessonsLearned',
    'futureImprovements',
    'result',
  ],
  architectureTechnologies: [
    ['Django', 'Python'],
    ['Vue.js', 'TypeScript'],
    ['PostgreSQL'],
    ['Nginx', 'Gunicorn'],
  ],
  featureStatuses: ['implemented', 'implemented', 'implemented', 'implemented'],
  codeSnippet: {
    language: 'python',
    caption: '',
    code: `def runGA():
    pop_mapel, pop_guru = generatePopulation(POPULASI)
    hasilPop = evaluasiPopulasi(pop_mapel, pop_guru, maxJamGuru)
    bestFitness = float("inf")
    log_data = []
    for gen in range(ITERATION):
        new_pop_mapel = []
        new_pop_guru  = []
        while len(new_pop_mapel) < POPULASI:
            p1_mapel, p1_guru = tournamentSelection(pop_mapel, pop_guru, hasilPop)
            p2_mapel, p2_guru = tournamentSelection(pop_mapel, pop_guru, hasilPop)
            if random.random() < CROSSOVER_PROB:
                c1_mapel, c1_guru, c2_mapel, c2_guru = crossover(
                    p1_mapel, p1_guru, p2_mapel, p2_guru
                )
            else:
                c1_mapel, c1_guru = p1_mapel.copy(), p1_guru.copy()
                c2_mapel, c2_guru = p2_mapel.copy(), p2_guru.copy()
            if random.random() < MUTATION_PROB:
                c1_mapel, c1_guru = mutasi(c1_mapel, c1_guru)
            if random.random() < MUTATION_PROB:
                c2_mapel, c2_guru = mutasi(c2_mapel, c2_guru)
            c1_mapel, c1_guru = repairOperator(c1_mapel, c1_guru)
            c2_mapel, c2_guru = repairOperator(c2_mapel, c2_guru)
            new_pop_mapel.append(c1_mapel)
            new_pop_guru.append(c1_guru)
            if len(new_pop_mapel) < POPULASI:
                new_pop_mapel.append(c2_mapel)
                new_pop_guru.append(c2_guru)
        pop_mapel = np.array(new_pop_mapel)
        pop_guru  = np.array(new_pop_guru)
        hasilPop = evaluasiPopulasi(pop_mapel, pop_guru, maxJamGuru)
        if gen % INTERVAL_GWO == 0 and gen != 0:
            print("----- GWO PHASE -----")
            for iter_gwo in range(GWO_ITERATION):
                pop_mapel, pop_guru = runGWO(pop_mapel, pop_guru, hasilPop)
                hasilPop = evaluasiPopulasi(pop_mapel, pop_guru, maxJamGuru)
                best_gwo = min(x["fitness"] for x in hasilPop)
                avg_gwo  = sum(x["fitness"] for x in hasilPop) / len(hasilPop)
                log_data.append([gen, "GWO", best_gwo, avg_gwo])
                print("GWO Iter", iter_gwo,"Best:", best_gwo,"Avg:", round(avg_gwo))
        best = min(hasilPop, key=lambda x: x["fitness"])
        avg = np.mean([x['fitness'] for x in hasilPop])
        if best["fitness"] < bestFitness:
            bestFitness = best["fitness"]
        # Menyimpan log GA
        log_data.append([gen,"GA", bestFitness, avg])
        print("Generasi", gen, "| Best Fitness:", bestFitness, "| avg:", avg)
    path_file = os.path.join("hasil/record/", RECORD_EXPORT)
    with open(path_file, mode="w", newline="") as file:
        writer = csv.writer(file)
        writer.writerow(["iterasi", "method","best", "avg"])
        writer.writerows(log_data)
    return best`,
  },
  database: {
    type: 'PostgreSQL',
    tables: [
      {
        name: 'timetables',
        description: '',
        columns: [
          { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY' },
          { name: 'class_id', type: 'UUID', constraints: 'REFERENCES classes' },
          { name: 'subject_id', type: 'UUID', constraints: 'REFERENCES subjects' },
          { name: 'teacher_id', type: 'UUID', constraints: 'REFERENCES teachers' },
          { name: 'start_time', type: 'TIME', constraints: 'NOT NULL' },
          { name: 'end_time', type: 'TIME', constraints: 'NOT NULL' },
          { name: 'day_of_week', type: 'INT', constraints: 'NOT NULL' },
        ],
      },
    ],
  },
  api: {
    type: 'REST',
    endpoints: [
      { method: 'GET', path: '/api/v1/timetables/class/:classId', description: '' },
      { method: 'POST', path: '/api/v1/timetables', description: '' },
      { method: 'PUT', path: '/api/v1/timetables/:id', description: '' },
    ],
  },

}

export default schoolTimetablingProject
