import React, { createContext, useContext, useReducer, useEffect, useState, useMemo, useCallback } from 'react';
import { Routes, Route, Link, useParams, useNavigate, NavLink } from 'react-router-dom';

// -------------------- DATA --------------------
const courses = [
  { id: 1, title: 'React Fundamentals', category: 'Programming', difficulty: 'Beginner', instructorId: 1, description: 'Learn the basics of React including components, state, props, and hooks.' },
  { id: 2, title: 'Advanced React Patterns', category: 'Programming', difficulty: 'Advanced', instructorId: 1, description: 'Dive deep into advanced React patterns like render props, HOCs, and context.' },
  { id: 3, title: 'UI/UX Design Principles', category: 'Design', difficulty: 'Beginner', instructorId: 2, description: 'Understand the core principles of UI/UX design and user-centered design.' },
  { id: 4, title: 'GraphQL with Apollo', category: 'Programming', difficulty: 'Intermediate', instructorId: 3, description: 'Build efficient GraphQL APIs with Apollo Server and client.' },
  { id: 5, title: 'Business Strategy 101', category: 'Business', difficulty: 'Beginner', instructorId: 4, description: 'Learn the fundamentals of business strategy and competitive advantage.' },
  { id: 6, title: 'Figma for Beginners', category: 'Design', difficulty: 'Beginner', instructorId: 2, description: 'Get started with Figma and learn to design modern interfaces.' },
  { id: 7, title: 'JavaScript Deep Dive', category: 'Programming', difficulty: 'Intermediate', instructorId: 3, description: 'Master JavaScript with closures, prototypes, and async programming.' },
  { id: 8, title: 'Leadership in Tech', category: 'Business', difficulty: 'Advanced', instructorId: 4, description: 'Develop leadership skills for managing technical teams.' }
];

const instructors = [
  { id: 1, name: 'John Doe', expertise: 'React, JavaScript', bio: 'Senior Frontend Engineer with 10+ years of experience.' },
  { id: 2, name: 'Jane Smith', expertise: 'UI/UX Design, Figma', bio: 'Lead Product Designer passionate about creating delightful user experiences.' },
  { id: 3, name: 'Alex Johnson', expertise: 'GraphQL, Node.js', bio: 'Full-stack developer and GraphQL enthusiast, author of several open-source libraries.' },
  { id: 4, name: 'Emily Davis', expertise: 'Business Strategy, Leadership', bio: 'MBA and tech executive with experience in scaling startups.' }
];

// -------------------- USER CONTEXT --------------------
const UserContext = createContext();

const initialState = { interested: [], enrolled: [] };

function userReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_INTERESTED':
      const interestedSet = new Set(state.interested);
      if (interestedSet.has(action.courseId)) interestedSet.delete(action.courseId);
      else interestedSet.add(action.courseId);
      return { ...state, interested: Array.from(interestedSet) };
    case 'TOGGLE_ENROLLED':
      const enrolledSet = new Set(state.enrolled);
      if (enrolledSet.has(action.courseId)) enrolledSet.delete(action.courseId);
      else enrolledSet.add(action.courseId);
      return { ...state, enrolled: Array.from(enrolledSet) };
    case 'SET_STATE':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialState);

  useEffect(() => {
    const stored = localStorage.getItem('userCourseState');
    if (stored) {
      try {
        dispatch({ type: 'SET_STATE', payload: JSON.parse(stored) });
      } catch (e) { console.error(e); }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('userCourseState', JSON.stringify(state));
  }, [state]);

  const toggleInterested = (courseId) => dispatch({ type: 'TOGGLE_INTERESTED', courseId });
  const toggleEnrolled = (courseId) => dispatch({ type: 'TOGGLE_ENROLLED', courseId });

  return (
    <UserContext.Provider value={{ ...state, toggleInterested, toggleEnrolled }}>
      {children}
    </UserContext.Provider>
  );
};

const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
};

// -------------------- UTILITIES --------------------
const getRecommendedCourses = (interested, enrolled) => {
  const userCourses = [...interested, ...enrolled];
  if (userCourses.length === 0) return [];
  const userCourseObjects = courses.filter(c => userCourses.includes(c.id));
  const categories = new Set(userCourseObjects.map(c => c.category));
  const difficulties = new Set(userCourseObjects.map(c => c.difficulty));
  return courses.filter(c => !userCourses.includes(c.id) && (categories.has(c.category) || difficulties.has(c.difficulty))).slice(0, 4);
};

const getInstructorName = (instructorId) => instructors.find(i => i.id === instructorId)?.name || 'Unknown';

// -------------------- COMPONENTS --------------------
const Loader = () => (
  <div className="d-flex justify-content-center my-5">
    <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div>
  </div>
);

const Navbar = () => {
  const navStyle = ({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal', color: isActive ? '#007bff' : '#333', textDecoration: 'none', marginRight: '1rem' });
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container">
        <NavLink className="navbar-brand" to="/">CoursePortal</NavLink>
        <div className="collapse navbar-collapse">
          <div className="navbar-nav">
            <NavLink className="nav-link" to="/" style={navStyle}>Home</NavLink>
            <NavLink className="nav-link" to="/courses" style={navStyle}>Courses</NavLink>
            <NavLink className="nav-link" to="/instructors" style={navStyle}>Instructors</NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

const CourseCard = ({ course }) => {
  const { interested, enrolled, toggleInterested, toggleEnrolled } = useUser();
  const isInterested = interested.includes(course.id);
  const isEnrolled = enrolled.includes(course.id);
  return (
    <div className="card h-100 shadow-sm hover-shadow transition">
      <div className="card-body">
        <h5 className="card-title">{course.title}</h5>
        <p className="card-text text-muted">{course.category} | {course.difficulty}</p>
        <p className="card-text">{course.description.substring(0, 80)}...</p>
        <p className="card-text"><small>Instructor: {getInstructorName(course.instructorId)}</small></p>
        <div className="d-flex justify-content-between align-items-center">
          <Link to={`/courses/${course.id}`} className="btn btn-primary btn-sm">View Details</Link>
          <div>
            <button className={`btn btn-sm me-2 ${isInterested ? 'btn-warning' : 'btn-outline-warning'}`} onClick={() => toggleInterested(course.id)}>
              {isInterested ? 'Interested' : 'Mark Interested'}
            </button>
            <button className={`btn btn-sm ${isEnrolled ? 'btn-success' : 'btn-outline-success'}`} onClick={() => toggleEnrolled(course.id)}>
              {isEnrolled ? 'Enrolled' : 'Enroll'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const FilterSortBar = ({ categories, difficulties, filters, onFilterChange, sortOption, onSortChange }) => (
  <div className="row mb-4">
    <div className="col-md-4 mb-2">
      <label className="form-label">Category</label>
      <select className="form-select" value={filters.category} onChange={(e) => onFilterChange('category', e.target.value)}>
        <option value="">All</option>
        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
      </select>
    </div>
    <div className="col-md-4 mb-2">
      <label className="form-label">Difficulty</label>
      <select className="form-select" value={filters.difficulty} onChange={(e) => onFilterChange('difficulty', e.target.value)}>
        <option value="">All</option>
        {difficulties.map(diff => <option key={diff} value={diff}>{diff}</option>)}
      </select>
    </div>
    <div className="col-md-4 mb-2">
      <label className="form-label">Sort By</label>
      <select className="form-select" value={sortOption} onChange={(e) => onSortChange(e.target.value)}>
        <option value="title-asc">Title (A-Z)</option>
        <option value="title-desc">Title (Z-A)</option>
        <option value="difficulty">Difficulty (Beginner to Advanced)</option>
      </select>
    </div>
  </div>
);

// -------------------- PAGES --------------------
const Home = () => {
  const [loading, setLoading] = useState(true);
  const { interested, enrolled } = useUser();
  const recommended = useMemo(() => getRecommendedCourses(interested, enrolled), [interested, enrolled]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="container mt-4">
      <div className="jumbotron bg-light p-5 rounded mb-4">
        <h1 className="display-4">Welcome to CoursePortal</h1>
        <p className="lead">Discover amazing courses taught by industry experts.</p>
        <Link to="/courses" className="btn btn-primary btn-lg">Browse Courses</Link>
      </div>
      <h2 className="mb-4">Recommended for You</h2>
      {recommended.length === 0 ? (
        <div className="alert alert-info">No recommendations yet. Start marking courses as interested or enrolled!</div>
      ) : (
        <div className="row">
          {recommended.map(course => (
            <div key={course.id} className="col-md-6 col-lg-3 mb-4">
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Courses = () => {
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: '', difficulty: '' });
  const [sortOption, setSortOption] = useState('title-asc');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const categories = useMemo(() => [...new Set(courses.map(c => c.category))], []);
  const difficulties = useMemo(() => [...new Set(courses.map(c => c.difficulty))], []);

  const filteredCourses = useMemo(() => {
    let result = courses.filter(c => (!filters.category || c.category === filters.category) && (!filters.difficulty || c.difficulty === filters.difficulty));
    if (sortOption === 'title-asc') result.sort((a,b) => a.title.localeCompare(b.title));
    else if (sortOption === 'title-desc') result.sort((a,b) => b.title.localeCompare(a.title));
    else if (sortOption === 'difficulty') {
      const order = { Beginner:1, Intermediate:2, Advanced:3 };
      result.sort((a,b) => order[a.difficulty] - order[b.difficulty]);
    }
    return result;
  }, [filters, sortOption]);

  const handleFilterChange = useCallback((type, val) => setFilters(prev => ({ ...prev, [type]: val })), []);
  const handleSortChange = useCallback(val => setSortOption(val), []);

  if (loading) return <Loader />;

  return (
    <div className="container mt-4">
      <h1 className="mb-4">All Courses</h1>
      <FilterSortBar categories={categories} difficulties={difficulties} filters={filters} onFilterChange={handleFilterChange} sortOption={sortOption} onSortChange={handleSortChange} />
      {filteredCourses.length === 0 ? (
        <div className="alert alert-warning">No courses found matching your filters.</div>
      ) : (
        <div className="row">
          {filteredCourses.map(course => (
            <div key={course.id} className="col-md-6 col-lg-4 mb-4">
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const CourseDetails = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [course, setCourse] = useState(null);
  const [similar, setSimilar] = useState([]);
  const { interested, enrolled, toggleInterested, toggleEnrolled } = useUser();

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = courses.find(c => c.id === parseInt(id));
      if (found) {
        setCourse(found);
        setSimilar(courses.filter(c => c.id !== found.id && (c.category === found.category || c.difficulty === found.difficulty)).slice(0, 4));
      } else setCourse(null);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  const isInterested = course && interested.includes(course.id);
  const isEnrolled = course && enrolled.includes(course.id);
  const instructor = course && instructors.find(i => i.id === course.instructorId);

  if (loading) return <Loader />;
  if (!course) return (
    <div className="container mt-4">
      <div className="alert alert-danger">Course not found!</div>
      <Link to="/courses" className="btn btn-primary">Back to Courses</Link>
    </div>
  );

  return (
    <div className="container mt-4">
      <nav aria-label="breadcrumb"><ol className="breadcrumb"><li className="breadcrumb-item"><Link to="/">Home</Link></li><li className="breadcrumb-item"><Link to="/courses">Courses</Link></li><li className="breadcrumb-item active">{course.title}</li></ol></nav>
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h1 className="card-title">{course.title}</h1>
          <p className="text-muted">{course.category} | {course.difficulty}</p>
          <p className="card-text">{course.description}</p>
          <div>
            <button className={`btn me-2 ${isInterested ? 'btn-warning' : 'btn-outline-warning'}`} onClick={() => toggleInterested(course.id)}>{isInterested ? 'Interested' : 'Mark Interested'}</button>
            <button className={`btn ${isEnrolled ? 'btn-success' : 'btn-outline-success'}`} onClick={() => toggleEnrolled(course.id)}>{isEnrolled ? 'Enrolled' : 'Enroll'}</button>
          </div>
        </div>
      </div>
      {instructor && (
        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h3>Instructor</h3>
            <h5>{instructor.name}</h5>
            <p className="text-muted">{instructor.expertise}</p>
            <p>{instructor.bio}</p>
          </div>
        </div>
      )}
      {similar.length > 0 && (
        <>
          <h3>You might also like</h3>
          <div className="row">
            {similar.map(s => (
              <div key={s.id} className="col-md-6 col-lg-3 mb-4">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">{s.title}</h5>
                    <p className="card-text text-muted">{s.category} | {s.difficulty}</p>
                    <Link to={`/courses/${s.id}`} className="btn btn-primary btn-sm">View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const Instructors = () => {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 500); return () => clearTimeout(t); }, []);
  if (loading) return <Loader />;
  return (
    <div className="container mt-4">
      <h1 className="mb-4">Our Instructors</h1>
      <div className="row">
        {instructors.map(inst => (
          <div key={inst.id} className="col-md-6 col-lg-4 mb-4">
            <div className="card h-100 shadow-sm hover-shadow transition">
              <div className="card-body">
                <h5 className="card-title">{inst.name}</h5>
                <p className="card-text text-muted">{inst.expertise}</p>
                <p className="card-text">{inst.bio}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const NotFound = () => (
  <div className="container text-center mt-5">
    <h1>404 - Page Not Found</h1>
    <p>The page you are looking for does not exist.</p>
    <Link to="/" className="btn btn-primary">Go Home</Link>
  </div>
);

// -------------------- MAIN APP --------------------
function App() {
  return (
    <UserProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/instructors" element={<Instructors />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </UserProvider>
  );
}

export default App;