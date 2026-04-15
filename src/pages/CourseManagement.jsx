import { useState } from 'react';
import { useCourse } from '../context/CourseContext';

const CourseManagement = () => {
  const {
    getAllCourses,
    createCourse,
    deleteCourse,
    updateCourse,
    duplicateCourse,
    DEFAULT_COURSE_TEMPLATE
  } = useCourse();

  const [showForm, setShowForm] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    rating: 72.0,
    slope: 130,
    holes: []
  });

  const courses = getAllCourses();

  const initializeForm = (courseToEdit = null) => {
    if (courseToEdit) {
      setFormData({
        name: courseToEdit.name,
        location: courseToEdit.location,
        rating: courseToEdit.rating,
        slope: courseToEdit.slope,
        holes: courseToEdit.holes
      });
      setEditingCourseId(courseToEdit.id);
    } else {
      setFormData({
        name: '',
        location: '',
        rating: 72.0,
        slope: 130,
        holes: [...DEFAULT_COURSE_TEMPLATE.front9, ...DEFAULT_COURSE_TEMPLATE.back9].map(h => ({ ...h }))
      });
      setEditingCourseId(null);
    }
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.location.trim()) {
      alert('Please enter course name and location');
      return;
    }

    if (formData.holes.length !== 18) {
      alert('Course must have exactly 18 holes');
      return;
    }

    if (editingCourseId) {
      updateCourse(editingCourseId, formData);
      alert('Course updated successfully!');
    } else {
      createCourse(formData);
      alert('Course created successfully!');
    }

    resetForm();
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingCourseId(null);
    setFormData({
      name: '',
      location: '',
      rating: 72.0,
      slope: 130,
      holes: []
    });
  };

  const handleHoleChange = (holeIndex, field, value) => {
    const updatedHoles = [...formData.holes];
    updatedHoles[holeIndex] = {
      ...updatedHoles[holeIndex],
      [field]: field === 'hole' ? parseInt(value) : parseInt(value)
    };
    setFormData(prev => ({ ...prev, holes: updatedHoles }));
  };

  const handleDeleteCourse = (courseId) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      deleteCourse(courseId);
      alert('Course deleted successfully');
    }
  };

  const handleDuplicateCourse = (courseId) => {
    const duplicated = duplicateCourse(courseId);
    if (duplicated) {
      alert('Course duplicated successfully!');
    }
  };

  return (
    <div>
      <h1 className="page-header">Course Management</h1>

      {/* Create Course Button */}
      <button
        onClick={() => initializeForm()}
        className="btn-primary mb-8"
      >
        {showForm ? 'Cancel' : '+ Add New Course'}
      </button>

      {/* Course Form */}
      {showForm && (
        <div className="card mb-8 bg-gray-50">
          <h2 className="text-2xl font-bold text-golf-dark mb-6">
            {editingCourseId ? 'Edit Course' : 'Create New Course'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Course Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
                  placeholder="e.g., Championship Golf Club"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Location *
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
                  placeholder="e.g., Augusta, Georgia"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Course Rating
                </label>
                <input
                  type="number"
                  value={formData.rating}
                  onChange={(e) => setFormData(prev => ({ ...prev, rating: parseFloat(e.target.value) }))}
                  step="0.1"
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Slope Rating
                </label>
                <input
                  type="number"
                  value={formData.slope}
                  onChange={(e) => setFormData(prev => ({ ...prev, slope: parseInt(e.target.value) }))}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
                />
              </div>
            </div>

            {/* Holes Configuration */}
            <div>
              <h3 className="text-lg font-bold text-golf-dark mb-4">Hole Configuration</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Front 9 */}
                <div className="bg-white rounded-lg p-4 border-2 border-golf-green">
                  <h4 className="font-bold text-golf-dark mb-3">Front 9</h4>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {formData.holes.slice(0, 9).map((hole, idx) => (
                      <div key={idx} className="flex gap-2">
                        <div className="w-12">
                          <label className="text-xs text-gray-600">Hole</label>
                          <input
                            type="number"
                            value={hole.hole}
                            onChange={(e) => handleHoleChange(idx, 'hole', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-center"
                            readOnly
                          />
                        </div>
                        <div className="w-12">
                          <label className="text-xs text-gray-600">Par</label>
                          <input
                            type="number"
                            value={hole.par}
                            onChange={(e) => handleHoleChange(idx, 'par', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-center"
                            min="3"
                            max="5"
                          />
                        </div>
                        <div className="w-20">
                          <label className="text-xs text-gray-600">Index</label>
                          <input
                            type="number"
                            value={hole.strokeIndex}
                            onChange={(e) => handleHoleChange(idx, 'strokeIndex', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-center"
                            min="1"
                            max="18"
                          />
                        </div>
                        <div className="flex-1">
                          <label className="text-xs text-gray-600">Distance (yd)</label>
                          <input
                            type="number"
                            value={hole.distance}
                            onChange={(e) => handleHoleChange(idx, 'distance', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                            min="100"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200 text-sm font-semibold">
                    Par {formData.holes.slice(0, 9).reduce((sum, h) => sum + h.par, 0)} |{' '}
                    {formData.holes.slice(0, 9).reduce((sum, h) => sum + h.distance, 0)} yd
                  </div>
                </div>

                {/* Back 9 */}
                <div className="bg-white rounded-lg p-4 border-2 border-golf-green">
                  <h4 className="font-bold text-golf-dark mb-3">Back 9</h4>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {formData.holes.slice(9, 18).map((hole, idx) => (
                      <div key={idx + 9} className="flex gap-2">
                        <div className="w-12">
                          <label className="text-xs text-gray-600">Hole</label>
                          <input
                            type="number"
                            value={hole.hole}
                            onChange={(e) => handleHoleChange(idx + 9, 'hole', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-center"
                            readOnly
                          />
                        </div>
                        <div className="w-12">
                          <label className="text-xs text-gray-600">Par</label>
                          <input
                            type="number"
                            value={hole.par}
                            onChange={(e) => handleHoleChange(idx + 9, 'par', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-center"
                            min="3"
                            max="5"
                          />
                        </div>
                        <div className="w-20">
                          <label className="text-xs text-gray-600">Index</label>
                          <input
                            type="number"
                            value={hole.strokeIndex}
                            onChange={(e) => handleHoleChange(idx + 9, 'strokeIndex', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-center"
                            min="1"
                            max="18"
                          />
                        </div>
                        <div className="flex-1">
                          <label className="text-xs text-gray-600">Distance (yd)</label>
                          <input
                            type="number"
                            value={hole.distance}
                            onChange={(e) => handleHoleChange(idx + 9, 'distance', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                            min="100"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200 text-sm font-semibold">
                    Par {formData.holes.slice(9, 18).reduce((sum, h) => sum + h.par, 0)} |{' '}
                    {formData.holes.slice(9, 18).reduce((sum, h) => sum + h.distance, 0)} yd
                  </div>
                </div>
              </div>

              {/* Total */}
              <div className="mt-4 p-4 bg-golf-light rounded-lg">
                <p className="font-bold text-golf-dark">
                  Total: Par {formData.holes.reduce((sum, h) => sum + h.par, 0)} |{' '}
                  {formData.holes.reduce((sum, h) => sum + h.distance, 0)} yards
                </p>
              </div>
            </div>

            {/* Form Buttons */}
            <div className="flex gap-4 pt-4">
              <button type="submit" className="btn-primary flex-1">
                {editingCourseId ? 'Update Course' : 'Create Course'}
              </button>
              <button type="button" onClick={resetForm} className="btn-secondary flex-1">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Courses List */}
      {courses.length === 0 ? (
        <div className="card text-center py-8">
          <p className="text-gray-600 text-lg mb-4">No courses configured yet.</p>
          <button onClick={() => initializeForm()} className="btn-primary inline-block">
            Create First Course
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map(course => (
            <div key={course.id} className="card">
              <div className="pb-4 border-b border-gray-200">
                <h3 className="text-xl font-bold text-golf-dark mb-1">{course.name}</h3>
                <p className="text-sm text-gray-600">{course.location}</p>
              </div>

              <div className="py-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Par:</span>
                  <span className="font-bold text-golf-green">{course.par}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Length:</span>
                  <span className="font-bold">{course.length.toLocaleString()} yards</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Rating:</span>
                  <span className="font-bold">{course.rating}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Slope:</span>
                  <span className="font-bold">{course.slope}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 space-y-2">
                <a
                  href={`/courses/${course.id}`}
                  className="block px-4 py-2 bg-golf-green text-white rounded-lg font-semibold hover:bg-golf-dark transition-colors text-center"
                >
                  View Scorecard
                </a>
                <div className="flex gap-2">
                  <button
                    onClick={() => initializeForm(course)}
                    className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDuplicateCourse(course.id)}
                    className="flex-1 px-4 py-2 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 transition-colors text-sm"
                  >
                    Duplicate
                  </button>
                  <button
                    onClick={() => handleDeleteCourse(course.id)}
                    className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Help Section */}
      <div className="card mt-8 bg-blue-50 border-l-4 border-blue-400">
        <h3 className="text-lg font-bold text-blue-900 mb-3">💡 Course Management Tips</h3>
        <ul className="text-blue-800 space-y-2 text-sm">
          <li>✓ Configure hole-by-hole details: par, stroke index, and yardage</li>
          <li>✓ Set course rating and slope for handicap calculations</li>
          <li>✓ Duplicate existing courses to create variations (tees, layouts)</li>
          <li>✓ View complete scorecard with visual layout</li>
          <li>✓ Use different courses for different tournament rounds</li>
        </ul>
      </div>
    </div>
  );
};

export default CourseManagement;
