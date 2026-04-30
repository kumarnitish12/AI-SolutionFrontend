import { fetchCollegeById } from "@/lib/api";

export default async function CollegeDetailPage({ params }: { params: { id: string } }) {
  const college = await fetchCollegeById(params.id);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-6">
        <h1 className="text-2xl font-bold text-slate-900">{college.name}</h1>
        <p className="mt-2 text-sm text-slate-600">{college.overview}</p>
        <div className="mt-4 grid gap-3 text-sm md:grid-cols-3">
          <p className="rounded bg-slate-50 p-3">Location: {college.location}</p>
          <p className="rounded bg-slate-50 p-3">Annual Fees: Rs {college.fees.toLocaleString("en-IN")}</p>
          <p className="rounded bg-slate-50 p-3">Rating: {college.rating}</p>
        </div>
      </section>

      <section className="rounded-lg border bg-white p-6">
        <h2 className="text-lg font-semibold">Courses Offered</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b text-slate-600">
                <th className="py-2">Course</th>
                <th className="py-2">Duration</th>
                <th className="py-2">Annual Fees</th>
              </tr>
            </thead>
            <tbody>
              {college.courses.map((course) => (
                <tr key={course.id} className="border-b">
                  <td className="py-2">{course.course_name}</td>
                  <td className="py-2">{course.duration_years} years</td>
                  <td className="py-2">Rs {course.annual_fees.toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-lg border bg-white p-6">
        <h2 className="text-lg font-semibold">Placements</h2>
        {college.placement ? (
          <div className="mt-3 grid gap-3 text-sm md:grid-cols-2">
            <p className="rounded bg-slate-50 p-3">
              Average Package: {college.placement.avg_package_lpa} LPA
            </p>
            <p className="rounded bg-slate-50 p-3">
              Placement Percentage: {college.placement.placement_percentage}%
            </p>
            <p className="rounded bg-slate-50 p-3 md:col-span-2">
              Top Recruiters: {college.placement.top_recruiters.join(", ")}
            </p>
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-600">Placement data is not available yet.</p>
        )}
      </section>
    </div>
  );
}
