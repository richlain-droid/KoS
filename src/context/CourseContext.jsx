import { createContext, useContext, useState } from 'react';

const CourseContext = createContext();

// Standard 18-hole course template
const DEFAULT_COURSE_TEMPLATE = {
  front9: [
    { hole: 1, par: 4, strokeIndex: 7, distance: 385 },
    { hole: 2, par: 4, strokeIndex: 3, distance: 425 },
    { hole: 3, par: 3, strokeIndex: 15, distance: 165 },
    { hole: 4, par: 4, strokeIndex: 9, distance: 410 },
    { hole: 5, par: 5, strokeIndex: 1, distance: 545 },
    { hole: 6, par: 4, strokeIndex: 11, distance: 395 },
    { hole: 7, par: 3, strokeIndex: 17, distance: 145 },
    { hole: 8, par: 4, strokeIndex: 5, distance: 420 },
    { hole: 9, par: 4, strokeIndex: 13, distance: 400 }
  ],
  back9: [
    { hole: 10, par: 4, strokeIndex: 10, distance: 415 },
    { hole: 11, par: 3, strokeIndex: 18, distance: 155 },
    { hole: 12, par: 4, strokeIndex: 6, distance: 435 },
    { hole: 13, par: 5, strokeIndex: 2, distance: 560 },
    { hole: 14, par: 4, strokeIndex: 12, distance: 390 },
    { hole: 15, par: 3, strokeIndex: 16, distance: 175 },
    { hole: 16, par: 4, strokeIndex: 8, distance: 400 },
    { hole: 17, par: 5, strokeIndex: 4, distance: 535 },
    { hole: 18, par: 4, strokeIndex: 14, distance: 410 }
  ]
};

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([
    {
      id: 1,
      name: 'Championship Golf Club',
      location: 'Championship Golf Club',
      par: 72,
      rating: 75.2,
      slope: 130,
      length: 7256,
      holes: [...DEFAULT_COURSE_TEMPLATE.front9, ...DEFAULT_COURSE_TEMPLATE.back9],
      createdAt: new Date()
    }
  ]);
  const [nextCourseId, setNextCourseId] = useState(2);

  // Create a new course
  const createCourse = (courseData) => {
    const front9 = courseData.holes.slice(0, 9);
    const back9 = courseData.holes.slice(9, 18);

    const totalPar = courseData.holes.reduce((sum, hole) => sum + hole.par, 0);
    const totalLength = courseData.holes.reduce((sum, hole) => sum + hole.distance, 0);

    const newCourse = {
      id: nextCourseId,
      ...courseData,
      par: totalPar,
      length: totalLength,
      holes: courseData.holes,
      createdAt: new Date()
    };

    setCourses([...courses, newCourse]);
    setNextCourseId(nextCourseId + 1);
    return newCourse;
  };

  // Get all courses
  const getAllCourses = () => courses;

  // Get course by ID
  const getCourseById = (id) => courses.find(c => c.id === id);

  // Update course
  const updateCourse = (id, updatedData) => {
    const totalPar = updatedData.holes.reduce((sum, hole) => sum + hole.par, 0);
    const totalLength = updatedData.holes.reduce((sum, hole) => sum + hole.distance, 0);

    setCourses(courses.map(c =>
      c.id === id
        ? { ...c, ...updatedData, par: totalPar, length: totalLength }
        : c
    ));
  };

  // Delete course
  const deleteCourse = (id) => {
    setCourses(courses.filter(c => c.id !== id));
  };

  // Get front 9 holes
  const getFront9 = (courseId) => {
    const course = getCourseById(courseId);
    return course ? course.holes.slice(0, 9) : [];
  };

  // Get back 9 holes
  const getBack9 = (courseId) => {
    const course = getCourseById(courseId);
    return course ? course.holes.slice(9, 18) : [];
  };

  // Get front 9 par totals
  const getFront9Stats = (courseId) => {
    const holes = getFront9(courseId);
    return {
      par: holes.reduce((sum, h) => sum + h.par, 0),
      distance: holes.reduce((sum, h) => sum + h.distance, 0)
    };
  };

  // Get back 9 par totals
  const getBack9Stats = (courseId) => {
    const holes = getBack9(courseId);
    return {
      par: holes.reduce((sum, h) => sum + h.par, 0),
      distance: holes.reduce((sum, h) => sum + h.distance, 0)
    };
  };

  // Get course stats
  const getCourseStats = (courseId) => {
    const course = getCourseById(courseId);
    if (!course) return null;

    return {
      par: course.par,
      distance: course.length,
      rating: course.rating,
      slope: course.slope
    };
  };

  // Update a single hole
  const updateHole = (courseId, holeNumber, holeData) => {
    const course = getCourseById(courseId);
    if (!course) return;

    const updatedHoles = course.holes.map(h =>
      h.hole === holeNumber ? { ...h, ...holeData } : h
    );

    updateCourse(courseId, { ...course, holes: updatedHoles });
  };

  // Duplicate course
  const duplicateCourse = (courseId) => {
    const course = getCourseById(courseId);
    if (!course) return null;

    const newCourse = {
      ...course,
      id: nextCourseId,
      name: `${course.name} (Copy)`,
      createdAt: new Date(),
      holes: course.holes.map(h => ({ ...h }))
    };

    setCourses([...courses, newCourse]);
    setNextCourseId(nextCourseId + 1);
    return newCourse;
  };

  return (
    <CourseContext.Provider value={{
      courses,
      createCourse,
      getAllCourses,
      getCourseById,
      updateCourse,
      deleteCourse,
      getFront9,
      getBack9,
      getFront9Stats,
      getBack9Stats,
      getCourseStats,
      updateHole,
      duplicateCourse,
      DEFAULT_COURSE_TEMPLATE
    }}>
      {children}
    </CourseContext.Provider>
  );
};

export const useCourse = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourse must be used within a CourseProvider');
  }
  return context;
};
