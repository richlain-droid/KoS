const Rules = () => {
  const rules = [
    {
      title: 'Tournament Format',
      content: 'King of Swing 26 is a 54-hole stroke play tournament held over three days. Players compete for the lowest total score across all rounds. Ties are broken by the player with the lowest score in round 3.'
    },
    {
      title: 'Scoring Rules',
      content: 'Score is recorded by the number of strokes taken to complete each hole. All official Rules of Golf apply. Scorecards must be signed by both the player and the marker. Gross scores are used throughout the tournament.'
    },
    {
      title: 'Handicap',
      content: 'Players are classified by their handicap index. Players must have a current USGA handicap index or equivalent from their home country. Maximum handicap index for entry is 12.'
    },
    {
      title: 'Tee Times',
      content: 'Tee times are assigned based on the current leaderboard standings. Lead group tees off at 2:00 PM each day. Groups play in reverse order of current score, with the leader playing in the final group.'
    },
    {
      title: 'Pace of Play',
      content: 'Players must complete play of each hole within a reasonable time. Galleries should not distract players. Failure to maintain pace may result in a one-stroke penalty per The Rules of Golf.'
    },
    {
      title: 'Equipment',
      content: 'Each player may use up to 14 golf clubs during play. Players may use a golf cart or walk the course. All equipment must conform to the Rules of Golf.'
    },
    {
      title: 'Conduct',
      content: 'Players must conduct themselves with integrity and courtesy. Unsportsmanlike conduct may result in disqualification. Violations of the Rules of Golf will be enforced by tournament officials.'
    },
    {
      title: 'Scoring Records',
      content: 'Tournament officials maintain all scoring records. Players may request score verification through the pro shop. All decisions by the tournament committee are final.'
    },
    {
      title: 'Withdrawal',
      content: 'Players who withdraw from the tournament must notify a tournament official immediately. Prizes for withdrawn players are forfeited unless officially excused by the tournament director.'
    },
    {
      title: 'Final Standings',
      content: 'Final standings are determined by total strokes for all 54 holes. Championship trophies are awarded to the top 10 finishers. Ties for prize positions are broken using the prescribed tiebreaker rules.'
    }
  ];

  return (
    <div>
      <h1 className="page-header">Tournament Rules</h1>

      <div className="mb-6 card bg-golf-light border-l-4 border-golf-green">
        <p className="text-golf-dark font-semibold">
          All players must adhere to The Rules of Golf as approved by the USGA and R&A. In case of a dispute, the tournament committee's ruling is final.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rules.map((rule, idx) => (
          <div key={idx} className="card border-l-4 border-golf-green">
            <h2 className="text-lg font-bold text-golf-dark mb-3">{rule.title}</h2>
            <p className="text-gray-700 leading-relaxed">{rule.content}</p>
          </div>
        ))}
      </div>

      {/* Important Dates */}
      <div className="card mt-8 bg-white">
        <h2 className="text-2xl font-bold text-golf-dark mb-6">Important Dates & Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-bold text-golf-green mb-4">Tournament Schedule</h3>
            <ul className="space-y-3">
              <li>
                <span className="font-semibold text-golf-dark">Round 1:</span>
                <p className="text-gray-600">Thursday, April 10, 2026</p>
              </li>
              <li>
                <span className="font-semibold text-golf-dark">Round 2:</span>
                <p className="text-gray-600">Friday, April 11, 2026</p>
              </li>
              <li>
                <span className="font-semibold text-golf-dark">Round 3:</span>
                <p className="text-gray-600">Saturday, April 12, 2026</p>
              </li>
              <li>
                <span className="font-semibold text-golf-dark">Awards Ceremony:</span>
                <p className="text-gray-600">Saturday, April 12, 7:00 PM</p>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-golf-green mb-4">Contact Information</h3>
            <ul className="space-y-3 text-gray-700">
              <li>
                <span className="font-semibold">Tournament Director:</span>
                <p>John Anderson</p>
                <p className="text-sm text-gray-500">john@kingofswing.com</p>
              </li>
              <li>
                <span className="font-semibold">Rules Official:</span>
                <p>Sarah Mitchell</p>
                <p className="text-sm text-gray-500">rules@kingofswing.com</p>
              </li>
              <li>
                <span className="font-semibold">Phone:</span>
                <p>(555) 123-4567</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rules;
