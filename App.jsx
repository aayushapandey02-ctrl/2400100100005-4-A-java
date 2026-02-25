import Header from "./Header";
import StudentCard from "./StudentCard";
import Footer from "./Footer";

function App() {
const students = [
{ id: 1, name: "Amit", age: 26, course: "React" },
{ id: 2, name: "Aayusha", age: 22, course: "Java" }
];

return (
<div>
<Header />

{students.map(student => (
<StudentCard
key={student.id}
name={student.name}
age={student.age}
course={student.course}
/>
))}

<Footer />
</div>
);
}

export default App;
