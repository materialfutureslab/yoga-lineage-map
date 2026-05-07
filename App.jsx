import React, { useMemo, useState } from 'react';

const initialTeachers = [
  {
    id: 'maya-levin',
    name: 'Maya Levin',
    location: 'Toronto, Canada',
    styles: ['Hatha', 'Vinyasa', 'Meditation'],
    studiedUnder: ['anand-sharma', 'claire-morgan'],
    trainings: ['200h Hatha Yoga', '50h Meditation'],
    verification: 'Self-reported',
    bio: 'A yoga teacher focused on accessible, breath-led practice and nervous system regulation.'
  },
  {
    id: 'anand-sharma',
    name: 'Anand Sharma',
    location: 'Rishikesh, India',
    styles: ['Hatha', 'Pranayama'],
    studiedUnder: ['swami-devanand'],
    trainings: ['Traditional Hatha Lineage'],
    verification: 'Public source',
    bio: 'Senior teacher with a traditional Hatha and pranayama background.'
  },
  {
    id: 'claire-morgan',
    name: 'Claire Morgan',
    location: 'London, UK',
    styles: ['Vinyasa', 'Yin'],
    studiedUnder: [],
    trainings: ['500h Vinyasa', 'Yin Yoga'],
    verification: 'Verified by teacher',
    bio: 'Modern movement teacher blending vinyasa, yin, and embodied practice.'
  },
  {
    id: 'swami-devanand',
    name: 'Swami Devanand',
    location: 'India',
    styles: ['Classical Hatha', 'Vedanta'],
    studiedUnder: [],
    trainings: ['Classical Yoga Tradition'],
    verification: 'Historical / needs review',
    bio: 'A traditional teacher connected to classical yoga study and practice.'
  }
];

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function createId(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function TeacherNode({ teacher, selected, onClick, x, y }) {
  return (
    <button
      className={selected ? 'node active' : 'node'}
      onClick={() => onClick(teacher)}
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <div className="node-circle">{getInitials(teacher.name)}</div>
      <div className="node-name">{teacher.name}</div>
    </button>
  );
}

export default function App() {
  const [teachers, setTeachers] = useState(initialTeachers);
  const [selectedTeacher, setSelectedTeacher] = useState(initialTeachers[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [newTeacherName, setNewTeacherName] = useState('');
  const [newTeacherStudiedUnder, setNewTeacherStudiedUnder] = useState('');

  const teacherById = useMemo(() => {
    return Object.fromEntries(teachers.map((teacher) => [teacher.id, teacher]));
  }, [teachers]);

  const filteredTeachers = teachers.filter((teacher) => {
    const text = `${teacher.name} ${teacher.location} ${teacher.styles.join(' ')}`.toLowerCase();
    return text.includes(searchTerm.toLowerCase());
  });

  const positions = {
    'swami-devanand': { x: 50, y: 16 },
    'anand-sharma': { x: 35, y: 42 },
    'claire-morgan': { x: 68, y: 42 },
    'maya-levin': { x: 50, y: 72 }
  };

  function addTeacher() {
    if (!newTeacherName.trim()) return;

    const teacher = {
      id: createId(newTeacherName),
      name: newTeacherName.trim(),
      location: 'Add location',
      styles: ['Add style'],
      studiedUnder: newTeacherStudiedUnder ? [newTeacherStudiedUnder] : [],
      trainings: ['Add training'],
      verification: 'Self-reported',
      bio: 'Add a short teacher bio and lineage notes.'
    };

    setTeachers((current) => [...current, teacher]);
    setSelectedTeacher(teacher);
    setNewTeacherName('');
    setNewTeacherStudiedUnder('');
  }

  const selectedStudiedUnder = selectedTeacher.studiedUnder
    .map((id) => teacherById[id])
    .filter(Boolean);

  const selectedStudents = teachers.filter((teacher) =>
    teacher.studiedUnder.includes(selectedTeacher.id)
  );

  return (
    <main className="app">
      <div className="shell">
        <section className="hero">
          <div>
            <div className="kicker">Living archive of yoga lineages</div>
            <h1>Yoga Lineage Map</h1>
            <p>
              A simple prototype for mapping who studied under whom, linking teachers,
              schools, traditions, and modern yoga communities.
            </p>
          </div>
        </section>

        <section className="grid">
          <aside className="panel">
            <input
              className="search"
              placeholder="Search teachers, styles, places..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            <div className="teacher-list">
              {filteredTeachers.map((teacher) => (
                <button
                  key={teacher.id}
                  onClick={() => setSelectedTeacher(teacher)}
                  className={
                    selectedTeacher.id === teacher.id
                      ? 'teacher-button active'
                      : 'teacher-button'
                  }
                >
                  {teacher.name}
                  <span>{teacher.styles.join(' • ')}</span>
                </button>
              ))}
            </div>

            <div className="add-box">
              <h3>Add a teacher</h3>
              <input
                placeholder="Teacher name"
                value={newTeacherName}
                onChange={(event) => setNewTeacherName(event.target.value)}
              />
              <select
                value={newTeacherStudiedUnder}
                onChange={(event) => setNewTeacherStudiedUnder(event.target.value)}
              >
                <option value="">Studied under...</option>
                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.name}
                  </option>
                ))}
              </select>
              <button className="primary-button" onClick={addTeacher}>
                Create profile
              </button>
            </div>
          </aside>

          <section className="panel graph">
            <div className="graph-label">Interactive lineage graph</div>

            <svg>
              <line x1="50%" y1="16%" x2="35%" y2="42%" stroke="#d4d4d8" strokeWidth="2" />
              <line x1="35%" y1="42%" x2="50%" y2="72%" stroke="#d4d4d8" strokeWidth="2" />
              <line x1="68%" y1="42%" x2="50%" y2="72%" stroke="#d4d4d8" strokeWidth="2" />
            </svg>

            {teachers.slice(0, 4).map((teacher) => (
              <TeacherNode
                key={teacher.id}
                teacher={teacher}
                selected={selectedTeacher.id === teacher.id}
                onClick={setSelectedTeacher}
                x={positions[teacher.id]?.x || 50}
                y={positions[teacher.id]?.y || 50}
              />
            ))}
          </section>

          <aside className="panel profile">
            <div className="profile-header">
              <div className="avatar">{getInitials(selectedTeacher.name)}</div>
              <div>
                <h2>{selectedTeacher.name}</h2>
                <div className="meta">{selectedTeacher.location}</div>
              </div>
            </div>

            <p className="bio">{selectedTeacher.bio}</p>

            <div className="section">
              <h3>Styles</h3>
              <div className="tags">
                {selectedTeacher.styles.map((style) => (
                  <span className="tag" key={style}>{style}</span>
                ))}
              </div>
            </div>

            <div className="section">
              <h3>Studied under</h3>
              {selectedStudiedUnder.length ? (
                selectedStudiedUnder.map((teacher) => (
                  <button
                    className="link-button"
                    key={teacher.id}
                    onClick={() => setSelectedTeacher(teacher)}
                  >
                    {teacher.name}
                  </button>
                ))
              ) : (
                <div className="empty">No teachers added yet.</div>
              )}
            </div>

            <div className="section">
              <h3>Students</h3>
              {selectedStudents.length ? (
                selectedStudents.map((teacher) => (
                  <button
                    className="link-button"
                    key={teacher.id}
                    onClick={() => setSelectedTeacher(teacher)}
                  >
                    {teacher.name}
                  </button>
                ))
              ) : (
                <div className="empty">No students linked yet.</div>
              )}
            </div>

            <div className="section verification">
              <strong>Verification</strong>
              <div>{selectedTeacher.verification}</div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
