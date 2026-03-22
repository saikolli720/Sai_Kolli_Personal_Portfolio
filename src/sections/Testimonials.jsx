export const Testimonials = () => {
  const education = [
    {
      degree: "B.Tech in Computer Science and Engineering",
      college: "Vishnu Institute of Technology",
      year: "2022 - 2026",
      score: "CGPA: 8.9",
      logo: "https://www.vishnu.edu.in/upload_news/newlogo.bmp", 
    },
    {
      degree: "Intermediate (12th)",
      college: "Narayana Junior College",
      year: "2020 - 2022",
      score: "Percentage: 92%",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCf5XGoX8h-Excdvb2L55u24HmoSV2-ah_uA&s", 
    },
    {
      degree: "SSC (10th)",
      college: "Scri Chaitanya E.M High School",
      year: "2019 - 2020",
      score: "Percentage: 92%",
      logo: "data:image/png;base64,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", 
    },
  ];

  return (
    <section id="education" className="py-32 relative overflow-hidden">
      
      <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            My Education
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Academic{" "}
            <span className="font-serif italic font-normal text-white">
              Journey.
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((item, index) => (
            <div
              key={index}
              className="glass p-8 rounded-3xl glow-border animate-fade-in flex items-center gap-6"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              
              {/* Logo */}
              {item.logo && (
                <img
                  src={item.logo}
                  alt="logo"
                  className="w-14 h-14 object-contain rounded-lg bg-white p-1"
                />
              )}

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-1">
                  {item.degree}
                </h3>

                <p className="text-muted-foreground mb-1">
                  {item.college}
                </p>

                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{item.year}</span>
                  <span>{item.score}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};