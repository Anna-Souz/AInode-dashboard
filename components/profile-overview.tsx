import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { User } from "lucide-react"

export function ProfileOverview() {
  const skills = [
    { name: "Python", level: 95, color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
    { name: "Machine Learning", level: 75, color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
    { name: "Data Structures & Algorithms", level: 82, color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
    { name: "Cloud Computing", level: 65, color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
  ]

  const scores = [
    { label: "Overall", value: "92%", variant: "default" as const },
    { label: "MCQ", value: "88%", variant: "secondary" as const },
    { label: "Coding", value: "95%", variant: "secondary" as const },
    { label: "Writing", value: "90%", variant: "secondary" as const },
  ]

  return (
    <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold text-gray-800">
          <User className="h-5 w-5 text-blue-600" />
          Profile Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Skill Summary */}
        <div>
          <h3 className="font-medium text-gray-900 mb-4">Skill Summary</h3>
          <div className="space-y-4">
            {skills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                  <span className="text-sm font-medium text-blue-600">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="flex gap-3">
          <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl border border-orange-200">
            <img src="/aws-logo.png" alt="AWS" className="h-6 w-6" />
            <span className="text-sm font-medium text-orange-700">Certified</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
            <img src="/azure-logo.png" alt="Azure" className="h-6 w-6" />
            <span className="text-sm font-medium text-blue-700">Azure</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200">
            <span className="text-sm font-medium text-gray-700">PMP</span>
          </div>
        </div>

        {/* Scores Snapshot */}
        <div>
          <h3 className="font-medium text-gray-900 mb-4">Scores Snapshot</h3>
          <div className="grid grid-cols-2 gap-3">
            {scores.map((score) => (
              <div
                key={score.label}
                className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl px-3 py-2 text-center"
              >
                <span className="text-xs text-blue-600 font-medium">{score.label}</span>
                <span className="ml-2 font-bold text-blue-800">{score.value}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
