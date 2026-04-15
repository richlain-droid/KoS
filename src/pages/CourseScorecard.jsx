import { useParams, useNavigate } from 'react-router-dom';
import { useCourse } from '../context/CourseContext';

const CourseScorecard = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { getCourseById, getFront9, getBack9, getFront9Stats, getBack9Stats } = useCourse();

  const course = getCourseById(parseInt(courseId));
  const front9 = getFront9(parseInt(courseId));
  const back9 = getBack9(parseInt(courseId));
  const front9Stats = getFront9Stats(parseInt(courseId));
  const back9Stats = getBack9Stats(parseInt(courseId));

  if (!course) {
    return (
      <div className="card text-center py-8">
        <p className="text-gray-600 text-lg">Course not found.</p>
        <button onClick={() => navigate('/courses')} className="btn-primary mt-4">
          Back to Courses
        </button>
      </div>
    );
  }

  const HoleCard = ({ hole }) => (
    <div className="bg-white rounded-lg border-2 border-gray-200 hover:border-golf-green transition-colors p-3 text-center">
      <div className="text-2xl font-bold text-golf-dark mb-2">{hole.hole}</div>
      
      <div className="space-y-1 text-sm">
        <div>
          <span className="text-gray-600">Par</span>
          <div className="text-lg font-bold text-golf-green">{hole.par}</div>
        </div>
        
        <div className="border-t border-gray-200 pt-1">
          <span className="text-gray-600 text-xs">HCP</span>
          <div className="font-semibold text-gray-900">{hole.strokeIndex}</div>
        </div>
        
        <div className="border-t border-gray-200 pt-1">
          <span className="text-gray-600 text-xs">Distance</span>
          <div className="font-semibold text-gray-900">{hole.distance}y</div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-6">
        <button 
          onClick={() => navigate('/courses')} 
          className="text-golf-green hover:underline text-sm"
        >
          ← Back to Courses
        </button>
      </div>

      {/* Course Header */}
      <div className="card mb-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-golf-dark mb-2">{course.name}</h1>
            <p className="text-gray-600 mb-4">{course.location}</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-gray-600 text-sm">Par</p>
                <p className="text-2xl font-bold text-golf-green">{course.par}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Length</p>
                <p className="text-2xl font-bold text-golf-dark">{course.length.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Rating</p>
                <p className="text-2xl font-bold text-golf-dark">{course.rating}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Slope</p>
                <p className="text-2xl font-bold text-golf-dark">{course.slope}</p>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => navigate('/courses')}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold text-sm"
          >
            Back
          </button>
        </div>
      </div>

      {/* Front 9 Scorecard */}
      <div className="card mb-8">
        <h2 className="text-2xl font-bold text-golf-dark mb-4">Front 9</h2>
        
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3 mb-4">
          {front9.map(hole => (
            <HoleCard key={hole.hole} hole={hole} />
          ))}
        </div>

        {/* Front 9 Summary */}
        <div className="bg-golf-light rounded-lg p-4 border-2 border-golf-green">
          <div className="grid grid-cols-3 md:grid-cols-5 text-center">
            <div>
              <p className="text-gray-700 text-sm font-semibold">Total Par</p>
              <p className="text-2xl font-bold text-golf-dark">{front9Stats.par}</p>
            </div>
            <div>
              <p className="text-gray-700 text-sm font-semibold">Total Distance</p>
              <p className="text-2xl font-bold text-golf-dark">{front9Stats.distance}</p>
            </div>
            <div>
              <p className="text-gray-700 text-sm font-semibold">Avg. Distance</p>
              <p className="text-2xl font-bold text-golf-dark">
                {Math.round(front9Stats.distance / 9)}
              </p>
            </div>
            <div className="hidden md:flex flex-col justify-center">
              <p className="text-gray-700 text-sm font-semibold">Avg. Par</p>
              <p className="text-2xl font-bold text-golf-dark">
                {(front9Stats.par / 9).toFixed(1)}
              </p>
            </div>
            <div className="hidden lg:flex flex-col justify-center">
              <p className="text-gray-700 text-sm font-semibold">Holes</p>
              <p className="text-2xl font-bold text-golf-dark">9</p>
            </div>
          </div>
        </div>
      </div>

      {/* Back 9 Scorecard */}
      <div className="card mb-8">
        <h2 className="text-2xl font-bold text-golf-dark mb-4">Back 9</h2>
        
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3 mb-4">
          {back9.map(hole => (
            <HoleCard key={hole.hole} hole={hole} />
          ))}
        </div>

        {/* Back 9 Summary */}
        <div className="bg-golf-light rounded-lg p-4 border-2 border-golf-green">
          <div className="grid grid-cols-3 md:grid-cols-5 text-center">
            <div>
              <p className="text-gray-700 text-sm font-semibold">Total Par</p>
              <p className="text-2xl font-bold text-golf-dark">{back9Stats.par}</p>
            </div>
            <div>
              <p className="text-gray-700 text-sm font-semibold">Total Distance</p>
              <p className="text-2xl font-bold text-golf-dark">{back9Stats.distance}</p>
            </div>
            <div>
              <p className="text-gray-700 text-sm font-semibold">Avg. Distance</p>
              <p className="text-2xl font-bold text-golf-dark">
                {Math.round(back9Stats.distance / 9)}
              </p>
            </div>
            <div className="hidden md:flex flex-col justify-center">
              <p className="text-gray-700 text-sm font-semibold">Avg. Par</p>
              <p className="text-2xl font-bold text-golf-dark">
                {(back9Stats.par / 9).toFixed(1)}
              </p>
            </div>
            <div className="hidden lg:flex flex-col justify-center">
              <p className="text-gray-700 text-sm font-semibold">Holes</p>
              <p className="text-2xl font-bold text-golf-dark">9</p>
            </div>
          </div>
        </div>
      </div>

      {/* 18-Hole Summary */}
      <div className="card mb-8 bg-gradient-to-r from-golf-green to-golf-dark text-white">
        <h3 className="text-xl font-bold mb-4">18-Hole Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-golf-light text-sm">Total Par</p>
            <p className="text-3xl font-bold">{course.par}</p>
          </div>
          <div>
            <p className="text-golf-light text-sm">Total Distance</p>
            <p className="text-3xl font-bold">{(course.length / 1000).toFixed(1)}K</p>
          </div>
          <div>
            <p className="text-golf-light text-sm">Course Rating</p>
            <p className="text-3xl font-bold">{course.rating}</p>
          </div>
          <div>
            <p className="text-golf-light text-sm">Slope Rating</p>
            <p className="text-3xl font-bold">{course.slope}</p>
          </div>
        </div>
      </div>

      {/* Detailed Table View */}
      <div className="card">
        <h3 className="text-xl font-bold text-golf-dark mb-4">Detailed Hole Information</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Front 9 Table */}
          <div>
            <h4 className="font-bold text-golf-dark mb-3">Front 9</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-golf-green text-white">
                  <tr>
                    <th className="px-3 py-2 text-left">Hole</th>
                    <th className="px-3 py-2 text-center">Par</th>
                    <th className="px-3 py-2 text-center">HCP</th>
                    <th className="px-3 py-2 text-right">Distance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {front9.map((hole) => (
                    <tr key={hole.hole} className="hover:bg-gray-50 transition-colors">
                      <td className="px-3 py-2 font-semibold">{hole.hole}</td>
                      <td className="px-3 py-2 text-center font-bold text-golf-green">{hole.par}</td>
                      <td className="px-3 py-2 text-center">{hole.strokeIndex}</td>
                      <td className="px-3 py-2 text-right">{hole.distance} yd</td>
                    </tr>
                  ))}
                  <tr className="bg-golf-light font-bold border-t-2 border-golf-green">
                    <td className="px-3 py-2">OUT</td>
                    <td className="px-3 py-2 text-center">{front9Stats.par}</td>
                    <td className="px-3 py-2 text-center">—</td>
                    <td className="px-3 py-2 text-right">{front9Stats.distance} yd</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Back 9 Table */}
          <div>
            <h4 className="font-bold text-golf-dark mb-3">Back 9</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-golf-green text-white">
                  <tr>
                    <th className="px-3 py-2 text-left">Hole</th>
                    <th className="px-3 py-2 text-center">Par</th>
                    <th className="px-3 py-2 text-center">HCP</th>
                    <th className="px-3 py-2 text-right">Distance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {back9.map((hole) => (
                    <tr key={hole.hole} className="hover:bg-gray-50 transition-colors">
                      <td className="px-3 py-2 font-semibold">{hole.hole}</td>
                      <td className="px-3 py-2 text-center font-bold text-golf-green">{hole.par}</td>
                      <td className="px-3 py-2 text-center">{hole.strokeIndex}</td>
                      <td className="px-3 py-2 text-right">{hole.distance} yd</td>
                    </tr>
                  ))}
                  <tr className="bg-golf-light font-bold border-t-2 border-golf-green">
                    <td className="px-3 py-2">IN</td>
                    <td className="px-3 py-2 text-center">{back9Stats.par}</td>
                    <td className="px-3 py-2 text-center">—</td>
                    <td className="px-3 py-2 text-right">{back9Stats.distance} yd</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 18-Hole Total */}
        <div className="mt-4 pt-4 border-t-2 border-golf-green flex justify-between items-center font-bold">
          <span className="text-golf-dark">TOTAL (18)</span>
          <span className="text-golf-green">Par {course.par}</span>
          <span>{course.length.toLocaleString()} yards</span>
        </div>
      </div>

      {/* Information */}
      <div className="card mt-8 bg-blue-50 border-l-4 border-blue-400">
        <h3 className="font-bold text-blue-900 mb-2">📊 Course Information</h3>
        <ul className="text-blue-800 space-y-1 text-sm">
          <li><strong>Course Rating:</strong> Represents the difficulty relative to par for a scratch golfer</li>
          <li><strong>Slope Rating:</strong> Indicates how difficult the course is for a bogey golfer (100 = standard)</li>
          <li><strong>Stroke Index (HCP):</strong> Indicates handicap stroke allocation by hole (lower = harder)</li>
        </ul>
      </div>
    </div>
  );
};

export default CourseScorecard;
