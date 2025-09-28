import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookOpen, Clock, Users, Star, Search, Play, CheckCircle } from "lucide-react"

const courses = [
  {
    id: 1,
    title: "Advanced Python Programming",
    instructor: "Dr. Sarah Johnson",
    category: "Programming",
    level: "Advanced",
    duration: "12 weeks",
    progress: 75,
    rating: 4.8,
    students: 1250,
    status: "In Progress",
    image: "/python-programming-course.png",
    nextLesson: "Decorators and Context Managers",
    completedLessons: 18,
    totalLessons: 24,
  },
  {
    id: 2,
    title: "Machine Learning Fundamentals",
    instructor: "Prof. Michael Chen",
    category: "AI/ML",
    level: "Intermediate",
    duration: "10 weeks",
    progress: 45,
    rating: 4.9,
    students: 2100,
    status: "In Progress",
    image: "/machine-learning-course.png",
    nextLesson: "Neural Networks Introduction",
    completedLessons: 12,
    totalLessons: 20,
  },
  {
    id: 3,
    title: "Data Structures & Algorithms",
    instructor: "Alex Rodriguez",
    category: "Computer Science",
    level: "Intermediate",
    duration: "8 weeks",
    progress: 100,
    rating: 4.7,
    students: 890,
    status: "Completed",
    image: "/data-structures-algorithms-course.png",
    completedLessons: 16,
    totalLessons: 16,
  },
  {
    id: 4,
    title: "Cloud Architecture with AWS",
    instructor: "Jennifer Liu",
    category: "Cloud Computing",
    level: "Advanced",
    duration: "14 weeks",
    progress: 20,
    rating: 4.6,
    students: 750,
    status: "In Progress",
    image: "/aws-cloud-architecture-course.jpg",
    nextLesson: "EC2 and Load Balancing",
    completedLessons: 4,
    totalLessons: 20,
  },
  {
    id: 5,
    title: "React & Next.js Development",
    instructor: "David Park",
    category: "Web Development",
    level: "Intermediate",
    duration: "6 weeks",
    progress: 0,
    rating: 4.8,
    students: 1500,
    status: "Not Started",
    image: "/react-nextjs-development-course.jpg",
    completedLessons: 0,
    totalLessons: 18,
  },
  {
    id: 6,
    title: "DevOps and CI/CD Pipeline",
    instructor: "Maria Garcia",
    category: "DevOps",
    level: "Advanced",
    duration: "10 weeks",
    progress: 60,
    rating: 4.5,
    students: 650,
    status: "In Progress",
    image: "/devops-cicd-pipeline-course.jpg",
    nextLesson: "Kubernetes Deployment",
    completedLessons: 12,
    totalLessons: 20,
  },
]

const stats = [
  { label: "Courses Enrolled", value: "6", icon: BookOpen },
  { label: "Completed", value: "1", icon: CheckCircle },
  { label: "In Progress", value: "4", icon: Clock },
  { label: "Total Hours", value: "156", icon: Users },
]

export default function CoursesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Courses</h1>
          <p className="text-gray-600 mt-1">Track your learning progress and continue your journey</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-full px-6 py-2 shadow-lg">
          Browse Courses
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

      {/* Search and Filter */}
      <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input placeholder="Search courses..." className="pl-10 bg-white/50 border-gray-200 rounded-xl" />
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
                <SelectItem value="devops">DevOps</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-full md:w-48 bg-white/50 border-gray-200 rounded-xl">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="not-started">Not Started</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card
            key={course.id}
            className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <div className="relative">
              <img src={course.image || "/placeholder.svg"} alt={course.title} className="w-full h-48 object-cover" />
              <Badge
                className={`absolute top-4 right-4 ${
                  course.status === "Completed"
                    ? "bg-green-500 hover:bg-green-600"
                    : course.status === "In Progress"
                      ? "bg-blue-500 hover:bg-blue-600"
                      : "bg-gray-500 hover:bg-gray-600"
                } text-white border-0`}
              >
                {course.status}
              </Badge>
            </div>

            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-gray-600 text-sm">by {course.instructor}</p>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {course.students}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    {course.rating}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium">
                      {course.completedLessons}/{course.totalLessons} lessons
                    </span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                  <p className="text-sm text-gray-600">{course.progress}% complete</p>
                </div>

                {course.nextLesson && course.status === "In Progress" && (
                  <div className="p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                    <p className="text-sm font-medium text-blue-800">Next Lesson:</p>
                    <p className="text-sm text-blue-600">{course.nextLesson}</p>
                  </div>
                )}

                <div className="flex gap-2">
                  {course.status === "Completed" ? (
                    <Button variant="outline" className="flex-1 rounded-xl bg-transparent">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Review
                    </Button>
                  ) : course.status === "In Progress" ? (
                    <Button className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl">
                      <Play className="w-4 h-4 mr-2" />
                      Continue
                    </Button>
                  ) : (
                    <Button className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl">
                      <Play className="w-4 h-4 mr-2" />
                      Start Course
                    </Button>
                  )}
                  <Button variant="outline" size="icon" className="rounded-xl bg-transparent">
                    <BookOpen className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
