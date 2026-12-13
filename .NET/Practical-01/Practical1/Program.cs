using System;

namespace StudentAdmissionManagement
{
    // Abstract Class (Abstraction)
    abstract class Person
    {
        protected string name;
        protected int age;

        // Default Constructor
        public Person()
        {
            name = "";
            age = 0;
        }

        // Parameterized Constructor
        public Person(string n, int a)
        {
            name = n;
            age = a;
        }

        // Abstract Method
        public abstract void Display();
    }

    // Inheritance
    class Student : Person
    {
        // Encapsulation (Private Data Members)
        private int studentId;
        private string course;
        private double admissionFee;

        // Default Constructor
        public Student()
        {
            studentId = 0;
            course = "";
            admissionFee = 0;
        }

        // Parameterized Constructor
        public Student(int id, string n, int a, string c, double fee)
            : base(n, a)
        {
            studentId = id;
            course = c;
            admissionFee = fee;
        }

        // Getter Methods
        public int GetStudentId()
        {
            return studentId;
        }

        public string GetCourse()
        {
            return course;
        }

        public double GetFee()
        {
            return admissionFee;
        }

        // Setter Methods
        public void SetCourse(string c)
        {
            course = c;
        }

        public void SetFee(double fee)
        {
            admissionFee = fee;
        }

        // Method Overriding (Polymorphism)
        public override void Display()
        {
            Console.WriteLine("\n----- Student Admission Details -----");
            Console.WriteLine("Student ID : " + studentId);
            Console.WriteLine("Name       : " + name);
            Console.WriteLine("Age        : " + age);
            Console.WriteLine("Course     : " + course);
            Console.WriteLine("Fee        : " + admissionFee);
        }
    }

    class Program
    {
        static void Main(string[] args)
        {
            int id, age;
            string name, course;
            double fee;

            Console.Write("Enter Student ID: ");
            id = Convert.ToInt32(Console.ReadLine());

            Console.Write("Enter Student Name: ");
            name = Console.ReadLine();

            Console.Write("Enter Age: ");
            age = Convert.ToInt32(Console.ReadLine());

            Console.Write("Enter Course: ");
            course = Console.ReadLine();

            Console.Write("Enter Admission Fee: ");
            fee = Convert.ToDouble(Console.ReadLine());

            // Object Creation
            Student s1 = new Student(id, name, age, course, fee);

            // Using Setter Methods
            s1.SetCourse(course);
            s1.SetFee(fee);

            // Display Details
            s1.Display();

            Console.ReadKey();
        }
    }
}