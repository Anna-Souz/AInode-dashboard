import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BookOpen } from "lucide-react"

export function LearningPath() {
  const courses = [
    { name: "Advanced Algorithms", progress: 60, color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
    { name: "System Design", progress: 40, color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
    { name: "Cloud Certification Prep", progress: 45, color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
  ]

  const mentors = [
    { name: "Mentor 1", role: "Cloud Architect", avatar: "/professional-mentor-1.jpg" },
    { name: "Mentor 2", role: "Senior Engineer", avatar: "/professional-mentor-2.jpg" },
    { name: "Mentor 3", role: "Tech Lead", avatar: "/professional-mentor-3.jpg" },
  ]

  return (
    <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold text-gray-800">
          <BookOpen className="h-5 w-5 text-blue-600" />
          Learning Path
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* IDP Progress */}
        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-lg">
          <h3 className="font-semibold mb-4 text-white">IDP Progress</h3>
          <div className="space-y-4">
            {courses.map((course) => (
              <div key={course.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/90">{course.name}</span>
                  <span className="text-sm font-medium text-white">{course.progress}% Complete</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div className="h-2 rounded-full bg-white/80" style={{ width: `${course.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mentorship Links */}
        <div>
          <h3 className="font-medium text-gray-900 mb-4">Mentorship Links</h3>
          <div className="flex gap-4">
            {mentors.map((mentor, index) => (
              <div key={index} className="text-center">
                <Avatar className="h-12 w-12 mx-auto mb-2 ring-2 ring-blue-200">
                  <AvatarImage src={mentor.avatar || "/placeholder.svg"} alt={mentor.name} />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                    M{index + 1}
                  </AvatarFallback>
                </Avatar>
                <p className="text-xs text-gray-700 font-medium">{mentor.name}</p>
                <p className="text-xs text-blue-600">{mentor.role}</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
