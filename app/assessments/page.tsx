import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ClipboardCheck, Clock, Trophy, Target, Search, Play, CheckCircle, AlertCircle, Calendar } from "lucide-react"

const assessments = [
  {
    id: 1,
    title: "Python Programming Fundamentals",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "45 min",
    questions: 25,
    status: "Completed",
    score: 92,
    maxScore: 100,
    completedDate: "2024-01-15",
    attempts: 1,
    maxAttempts: 3,
    description: "Test your knowledge of Python basics, data structures, and object-oriented programming.",
  },
  {
    id: 2,
    title: "Machine Learning Concepts",
    category: "AI/ML",
    difficulty: "Advanced",
    duration: "60 min",
    questions: 30,
    status: "In Progress",
    score: 0,
    maxScore: 100,
    attempts: 0,
    maxAttempts: 2,
    description: "Comprehensive assessment covering supervised learning, neural networks, and model evaluation.",
  },
  {
    id: 3,
    title: "Data Structures & Algorithms",
    category: "Computer Science",
    difficulty: "Advanced",
    duration: "90 min",
    questions: 40,
    status: "Available",
    score: 0,
    maxScore: 100,
    attempts: 0,
    maxAttempts: 3,
    description: "Advanced problems on trees, graphs, dynamic programming, and algorithm optimization.",
  },
  {
    id: 4,
    title: "Cloud Architecture Basics",
    category: "Cloud Computing",
    difficulty: "Beginner",
    duration: "30 min",
    questions: 20,
    status: "Completed",
    score: 88,
    maxScore: 100,
    completedDate: "2024-01-10",
    attempts: 2,
    maxAttempts: 3,
    description: "Introduction to cloud services, deployment models, and basic architecture patterns.",
  },
  {
    id: 5,
    title: "React Development Skills",
    category: "Web Development",
    difficulty: "Intermediate",
    duration: "50 min",
    questions: 28,
    status: "Failed",
    score: 65,
    maxScore: 100,
    completedDate: "2024-01-08",
    attempts: 2,
    maxAttempts: 3,
    description: "Assessment of React hooks, component lifecycle, state management, and best practices.",
  },
  {
    id: 6,
    title: "DevOps Fundamentals",
    category: "DevOps",
    difficulty: "Intermediate",
    duration: "40 min",
    questions: 22,
    status: "Locked",
    score: 0,
    maxScore: 100,
    attempts: 0,
    maxAttempts: 2,
    description: "CI/CD pipelines, containerization, monitoring, and infrastructure as code concepts.",
    prerequisite: "Complete Cloud Architecture Basics",
  },
]

const stats = [
  { label: "Total Assessments", value: "6", icon: ClipboardCheck },
  { label: "Completed", value: "2", icon: CheckCircle },
  { label: "Average Score", value: "90%", icon: Trophy },
  { label: "Time Spent", value: "4.2h", icon: Clock },
]

const upcomingAssessments = [
  {
    title: "JavaScript ES6+ Features",
    date: "2024-01-20",
    time: "10:00 AM",
    duration: "45 min",
  },
  {
    title: "Database Design Principles",
    date: "2024-01-22",
    time: "2:00 PM",
    duration: "60 min",
  },
]

export default function AssessmentsPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-500 hover:bg-green-600"
      case "In Progress":
        return "bg-blue-500 hover:bg-blue-600"
      case "Available":
        return "bg-cyan-500 hover:bg-cyan-600"
      case "Failed":
        return "bg-red-500 hover:bg-red-600"
      case "Locked":
        return "bg-gray-500 hover:bg-gray-600"
      default:
        return "bg-gray-500 hover:bg-gray-600"
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "text-green-600 bg-green-50"
      case "Intermediate":
        return "text-yellow-600 bg-yellow-50"
      case "Advanced":
        return "text-red-600 bg-red-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Assessments</h1>
          <p className="text-gray-600 mt-1">Test your knowledge and track your progress</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-full px-6 py-2 shadow-lg">
          Schedule Assessment
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Assessments */}
        <div className="lg:col-span-2 space-y-6">
          {/* Search and Filter */}
          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Search assessments..." className="pl-10 bg-white/50 border-gray-200 rounded-xl" />
                </div>
                <Select>
                  <SelectTrigger className="w-full md:w-48 bg-white/50 border-gray-200 rounded-xl">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="programming">Programming</SelectItem>
                    <SelectItem value="ai-ml">AI/ML</SelectItem>
                    <SelectItem value="web-dev">Web Development</SelectItem>
                    <SelectItem value="cloud">Cloud Computing</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-full md:w-48 bg-white/50 border-gray-200 rounded-xl">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Assessments List */}
          <div className="space-y-4">
            {assessments.map((assessment) => (
              <Card
                key={assessment.id}
                className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{assessment.title}</h3>
                        <Badge className={`${getStatusColor(assessment.status)} text-white border-0`}>
                          {assessment.status}
                        </Badge>
                        <Badge className={`${getDifficultyColor(assessment.difficulty)} border-0`}>
                          {assessment.difficulty}
                        </Badge>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">{assessment.description}</p>

                      <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {assessment.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Target className="w-4 h-4" />
                          {assessment.questions} questions
                        </div>
                        <div className="flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {assessment.attempts}/{assessment.maxAttempts} attempts
                        </div>
                      </div>

                      {assessment.status === "Completed" && (
                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <Trophy className="w-4 h-4 text-yellow-500" />
                            <span className="font-semibold text-gray-900">
                              Score: {assessment.score}/{assessment.maxScore}
                            </span>
                          </div>
                          <span className="text-sm text-gray-600">Completed on {assessment.completedDate}</span>
                        </div>
                      )}

                      {assessment.status === "Failed" && (
                        <div className="p-3 bg-red-50 rounded-xl mb-4">
                          <div className="flex items-center gap-2 mb-1">
                            <AlertCircle className="w-4 h-4 text-red-500" />
                            <span className="font-medium text-red-800">
                              Score: {assessment.score}/{assessment.maxScore} (Failed)
                            </span>
                          </div>
                          <p className="text-sm text-red-600">
                            You can retake this assessment. {assessment.maxAttempts - assessment.attempts} attempts
                            remaining.
                          </p>
                        </div>
                      )}

                      {assessment.prerequisite && (
                        <div className="p-3 bg-yellow-50 rounded-xl mb-4">
                          <p className="text-sm text-yellow-800">
                            <strong>Prerequisite:</strong> {assessment.prerequisite}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="ml-4">
                      {assessment.status === "Available" && (
                        <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl">
                          <Play className="w-4 h-4 mr-2" />
                          Start
                        </Button>
                      )}
                      {assessment.status === "In Progress" && (
                        <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl">
                          <Play className="w-4 h-4 mr-2" />
                          Continue
                        </Button>
                      )}
                      {assessment.status === "Completed" && (
                        <Button variant="outline" className="rounded-xl bg-transparent">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Review
                        </Button>
                      )}
                      {assessment.status === "Failed" && assessment.attempts < assessment.maxAttempts && (
                        <Button className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white rounded-xl">
                          <Play className="w-4 h-4 mr-2" />
                          Retake
                        </Button>
                      )}
                      {assessment.status === "Locked" && (
                        <Button disabled variant="outline" className="rounded-xl bg-transparent">
                          Locked
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Upcoming Scheduled */}
          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Upcoming Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingAssessments.map((assessment, index) => (
                <div key={index} className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">{assessment.title}</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>
                      {assessment.date} at {assessment.time}
                    </p>
                    <p>Duration: {assessment.duration}</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full rounded-xl bg-transparent">
                View All Scheduled
              </Button>
            </CardContent>
          </Card>

          {/* Performance Insights */}
          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-600" />
                Performance Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Programming</span>
                    <span className="font-medium">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Cloud Computing</span>
                    <span className="font-medium">88%</span>
                  </div>
                  <Progress value={88} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Web Development</span>
                    <span className="font-medium">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
              </div>
              <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                <p className="text-sm text-green-800">
                  <strong>Strength:</strong> Programming fundamentals
                </p>
              </div>
              <div className="p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl">
                <p className="text-sm text-orange-800">
                  <strong>Focus Area:</strong> Web Development skills need improvement
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
