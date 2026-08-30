// Java Programming - 100 MCQs Full Question Bank with Detailed Dry Runs & Explanations
const questionsData = [
  {
    id: 1,
    section: "Section A (1-Mark)",
    topic: "Inheritance",
    question: "Which keyword is used to inherit a class in Java?",
    code: null,
    options: [
      { key: "A", text: "implements" },
      { key: "B", text: "extends" },
      { key: "C", text: "inherits" },
      { key: "D", text: "super" }
    ],
    correct: "B",
    justification: "The 'extends' keyword is used when one class inherits from another class in Java.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Syntax Check", detail: "In Java, class inheritance uses the syntax: 'class Child extends Parent { }'." },
        { step: 2, title: "Comparison", detail: "'implements' is used for interfaces, 'inherits' is not a Java keyword, and 'super' is used to refer to parent class members/constructors." },
        { step: 3, title: "Conclusion", detail: "Therefore, option B ('extends') is the only correct keyword." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'implements' is used by a class to implement an interface, not to extend/inherit a class.",
          "B": "Correct! 'extends' is the Java keyword used for class-to-class and interface-to-interface inheritance.",
          "C": "Incorrect. 'inherits' is a conceptual term in OOP but is NOT a keyword in the Java programming language.",
          "D": "Incorrect. 'super' is a keyword used to refer to parent class members or constructors, not to declare class inheritance."
    },

    conceptKey: "Java Class Inheritance uses 'extends' for classes and 'implements' for interfaces."
  },
  {
    id: 2,
    section: "Section A (1-Mark)",
    topic: "Inheritance",
    question: "Which keyword is used to access members of the immediate superclass?",
    code: null,
    options: [
      { key: "A", text: "this" },
      { key: "B", text: "parent" },
      { key: "C", text: "super" },
      { key: "D", text: "base" }
    ],
    correct: "C",
    justification: "'super' refers to the immediate superclass members (variables, methods, constructors).",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Keyword Role", detail: "'this' refers to the current class instance." },
        { step: 2, title: "Super Keyword", detail: "'super' is a reserved keyword in Java used to invoke superclass methods ('super.method()'), access superclass variables ('super.var'), and call superclass constructor ('super()')." },
        { step: 3, title: "Invalid Keywords", detail: "'parent' and 'base' are not Java keywords (C# uses 'base', but Java uses 'super')." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'this' refers to the current object instance (same class).",
          "B": "Incorrect. 'parent' is not a valid Java keyword.",
          "C": "Correct! 'super' is the reserved keyword used to explicitly access superclass variables, methods, and constructors.",
          "D": "Incorrect. 'base' is used in languages like C#, but does not exist in Java."
    },

    conceptKey: "'super' refers to the immediate parent/superclass in Java."
  },
  {
    id: 3,
    section: "Section A (1-Mark)",
    topic: "Inheritance",
    question: "What is the output?",
    code: `class A { 
    int x = 10; 
}
class B extends A { 
    int y = 20; 
}
public class Main {
    public static void main(String[] args) {
        B obj = new B(); 
        System.out.println(obj.x + obj.y);
    }
}`,
    options: [
      { key: "A", text: "10" },
      { key: "B", text: "20" },
      { key: "C", text: "30" },
      { key: "D", text: "Error" }
    ],
    correct: "C",
    justification: "B inherits x = 10 from class A and has y = 20 of its own, so obj.x + obj.y = 10 + 20 = 30.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "B obj = new B();", state: "obj created in heap memory.", desc: "Class B extends A, so obj contains inherited field 'x = 10' and its own field 'y = 20'." },
        { step: 2, line: "obj.x", state: "Evaluates to 10", desc: "Accesses inherited integer field 'x' from superclass A." },
        { step: 3, line: "obj.y", state: "Evaluates to 20", desc: "Accesses integer field 'y' from class B." },
        { step: 4, line: "obj.x + obj.y", state: "10 + 20 = 30", desc: "Performs addition of two integer values." },
        { step: 5, line: "System.out.println(...)", state: "Prints: 30", desc: "Outputs 30 to standard output." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 10 is only the value of obj.x from class A; it ignores obj.y (20).",
          "B": "Incorrect. 20 is only the value of obj.y from class B; it ignores obj.x (10).",
          "C": "Correct! Subclass B inherits field x = 10 from A and declares y = 20. Thus, obj.x + obj.y = 10 + 20 = 30.",
          "D": "Incorrect. The code compiles without errors because non-private fields in superclasses are accessible through subclass instances."
    },

    conceptKey: "Subclass objects inherit all non-private fields of their superclass."
  },
  {
    id: 4,
    section: "Section A (1-Mark)",
    topic: "Inheritance",
    question: "Method overriding occurs when:",
    code: null,
    options: [
      { key: "A", text: "Two methods have different names" },
      { key: "B", text: "A subclass defines a method with the same signature as the superclass" },
      { key: "C", text: "Two methods have different parameters" },
      { key: "D", text: "A method is declared static" }
    ],
    correct: "B",
    justification: "A subclass provides its own implementation of an inherited method with the exact same signature (name, parameter list, and compatible return type).",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Overriding vs Overloading", detail: "Overloading occurs when methods have the same name but different parameters (within same or child class)." },
        { step: 2, title: "Overriding Rule", detail: "Overriding occurs when a subclass re-defines a method inherited from superclass with the exact same name and argument list." },
        { step: 3, title: "Static Methods Note", detail: "Static methods cannot be overridden (they are hidden via method hiding)." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. If methods have different names, they are completely unrelated separate methods.",
          "B": "Correct! Method overriding occurs when a subclass defines an inherited method with the identical name, parameters, and return type.",
          "C": "Incorrect. Having different parameters with the same method name defines method overloading (compile-time polymorphism), not overriding.",
          "D": "Incorrect. Static methods cannot be overridden in Java; they are subject to method hiding."
    },

    conceptKey: "Method Overriding requires the exact same method signature in parent and child class."
  },
  {
    id: 5,
    section: "Section A (1-Mark)",
    topic: "Inheritance",
    question: "What is the output?",
    code: `class A { 
    void show() { 
        System.out.println("A"); 
    } 
}
class B extends A { 
    void show() { 
        System.out.println("B"); 
    } 
}
public class Main {
    public static void main(String[] args) {
        A obj = new B(); 
        obj.show();
    }
}`,
    options: [
      { key: "A", text: "A" },
      { key: "B", text: "B" },
      { key: "C", text: "A B" },
      { key: "D", text: "Error" }
    ],
    correct: "B",
    justification: "Dynamic method dispatch resolves overridden methods at runtime based on the actual object type ('B'), not the reference type ('A').",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "A obj = new B();", state: "Reference type: A | Object type: B", desc: "An instance of subclass B is instantiated in Heap and referenced by variable 'obj' of type A (Upcasting)." },
        { step: 2, line: "obj.show();", state: "Runtime Polymorphism triggered", desc: "JVM inspects the actual object type in heap at runtime, which is 'B'." },
        { step: 3, line: "B.show() executes", state: "Executes System.out.println(\"B\")", desc: "B's overridden version of show() is invoked." },
        { step: 4, line: "Output", state: "Printed: B", desc: "Final output printed is B." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Even though reference variable 'obj' is of type A, the instantiated object in heap memory is of type B.",
          "B": "Correct! Dynamic Method Dispatch (Runtime Polymorphism) ensures that the method of the actual instantiated object ('B') is called at runtime.",
          "C": "Incorrect. Overriding replaces the method implementation dynamically; both methods are not called together unless super.show() is explicitly invoked.",
          "D": "Incorrect. Upcasting ('A obj = new B()') is valid and fully supported in Java polymorphism."
    },

    conceptKey: "Dynamic Method Dispatch (Runtime Polymorphism) always calls the overridden method of the actual object created in memory."
  },
  {
    id: 6,
    section: "Section A (1-Mark)",
    topic: "Inheritance",
    question: "Which keyword prevents a method from being overridden?",
    code: null,
    options: [
      { key: "A", text: "static" },
      { key: "B", text: "private" },
      { key: "C", text: "final" },
      { key: "D", text: "const" }
    ],
    correct: "C",
    justification: "A 'final' method in Java cannot be overridden by any subclass.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "final Keyword on Methods", detail: "Declaring 'final void myMethod()' explicitly forbids any child class from overriding it (compiler error if attempted)." },
        { step: 2, title: "final on Classes & Variables", detail: "A final class cannot be extended, and a final variable cannot be reassigned." },
        { step: 3, title: "Other options", detail: "private methods are not inherited (not visible to override), static methods are shadowed/hidden, and const is a reserved unused keyword." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'static' makes a method belong to the class rather than instances, causing method hiding rather than preventing overriding completely.",
          "B": "Incorrect. 'private' methods are not visible to child classes, but declaring 'final' is the specific keyword designed to prevent overriding.",
          "C": "Correct! A method declared with the 'final' keyword cannot be overridden by any subclass (compile error if attempted).",
          "D": "Incorrect. 'const' is a reserved keyword in Java from C++ that has no functionality and cannot be used."
    },

    conceptKey: "'final' on methods prevents overriding; 'final' on classes prevents inheritance."
  },
  {
    id: 7,
    section: "Section A (1-Mark)",
    topic: "Inheritance",
    question: "What is the output?",
    code: `class A { 
    int x = 10; 
}
class B extends A { 
    int x = 20; 
    void display() { 
        System.out.println(super.x); 
    } 
}
public class Main {
    public static void main(String[] args) {
        new B().display();
    }
}`,
    options: [
      { key: "A", text: "10" },
      { key: "B", text: "20" },
      { key: "C", text: "30" },
      { key: "D", text: "Error" }
    ],
    correct: "A",
    justification: "'super.x' explicitly refers to the field 'x' declared in superclass A, which is 10.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "new B()", state: "Heap object: Parent x=10, Child x=20", desc: "Instantiates object B. Field 'x' in B shadows field 'x' in A." },
        { step: 2, line: "display() called", state: "Inside B.display()", desc: "Invokes method display() on the newly created B instance." },
        { step: 3, line: "super.x", state: "Refers to A.x (= 10)", desc: "Using 'super' bypasses B's local field 'x=20' and accesses superclass A's field 'x=10'." },
        { step: 4, line: "System.out.println(super.x)", state: "Prints: 10", desc: "Outputs 10." }
      ]
    },
    optionAnalysis: {
          "A": "Correct! 'super.x' explicitly references the shadowed field 'x' of superclass A (which is 10), ignoring the subclass field x = 20.",
          "B": "Incorrect. 20 is the value of 'this.x' (the subclass field), not 'super.x'.",
          "C": "Incorrect. 30 would be the sum of both fields, but the code prints only 'super.x'.",
          "D": "Incorrect. The code is syntactically valid and compiles cleanly."
    },

    conceptKey: "Variables are shadowed (not overridden). 'super.variable' accesses the parent class variable."
  },
  {
    id: 8,
    section: "Section A (1-Mark)",
    topic: "Inheritance",
    question: "Dynamic method dispatch is associated with:",
    code: null,
    options: [
      { key: "A", text: "Method overloading" },
      { key: "B", text: "Method overriding" },
      { key: "C", text: "Constructor overloading" },
      { key: "D", text: "Static variables" }
    ],
    correct: "B",
    justification: "Dynamic method dispatch is the mechanism by which a call to an overridden method is resolved at runtime rather than compile-time.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Compile-Time vs Runtime Polymorphism", detail: "Method Overloading is resolved at compile-time (static binding)." },
        { step: 2, title: "Dynamic Method Dispatch", detail: "Method Overriding is resolved at runtime (dynamic binding / dynamic method dispatch) based on the object instance." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Method overloading is resolved at compile time (static binding).",
          "B": "Correct! Dynamic method dispatch is the runtime mechanism that binds overridden method calls to the actual object type at runtime.",
          "C": "Incorrect. Constructor overloading is resolved during compilation.",
          "D": "Incorrect. Static variables are bound at compile-time to the class."
    },

    conceptKey: "Dynamic method dispatch = Runtime Polymorphism via Method Overriding."
  },
  {
    id: 9,
    section: "Section A (1-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "Which keyword is used to declare an abstract class?",
    code: null,
    options: [
      { key: "A", text: "abstract" },
      { key: "B", text: "virtual" },
      { key: "C", text: "interface" },
      { key: "D", text: "super" }
    ],
    correct: "A",
    justification: "The 'abstract' keyword is used to declare an abstract class or method in Java.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Declaration Syntax", detail: "Syntax: 'abstract class ClassName { ... }'." },
        { step: 2, title: "Note on 'virtual'", detail: "'virtual' is a C++ keyword, not used in Java (in Java, all non-static, non-final methods are virtual by default)." }
      ]
    },
    optionAnalysis: {
          "A": "Correct! The 'abstract' keyword is used to declare an abstract class or method in Java.",
          "B": "Incorrect. 'virtual' is a C++ keyword. In Java, non-static/non-final methods are virtual by default.",
          "C": "Incorrect. 'interface' declares an interface, not an abstract class.",
          "D": "Incorrect. 'super' is used to refer to parent members, not for class declarations."
    },

    conceptKey: "'abstract' is the reserved Java keyword for abstract classes and methods."
  },
  {
    id: 10,
    section: "Section A (1-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "Can an abstract class be directly instantiated?",
    code: null,
    options: [
      { key: "A", text: "Yes" },
      { key: "B", text: "No" },
      { key: "C", text: "Only using super" },
      { key: "D", text: "Only using this" }
    ],
    correct: "B",
    justification: "Abstract classes cannot be instantiated directly using 'new AbstractClass()'. They must be extended by a concrete subclass.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Direct Instantiation", detail: "Attempting 'new AbstractClass()' results in a compile-time error." },
        { step: 2, title: "Subclassing", detail: "A concrete subclass must provide implementations for all abstract methods before instantiation." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Abstract classes cannot be directly instantiated with 'new' because they may contain incomplete abstract methods.",
          "B": "Correct! Abstract classes cannot be instantiated directly; you must instantiate a concrete subclass that implements all abstract methods.",
          "C": "Incorrect. 'super' is used to call the superclass constructor from within a subclass constructor, not to instantiate the abstract class directly.",
          "D": "Incorrect. 'this' refers to the current instance and cannot bypass the instantiation restriction."
    },

    conceptKey: "An abstract class serves as a blueprint and cannot be instantiated with 'new'."
  },
  {
    id: 11,
    section: "Section A (1-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "An abstract method does not contain a:",
    code: null,
    options: [
      { key: "A", text: "Return type" },
      { key: "B", text: "Method name" },
      { key: "C", text: "Method body" },
      { key: "D", text: "Parameter" }
    ],
    correct: "C",
    justification: "An abstract method has only a declaration followed by a semicolon; it has no method body (no curly braces `{}`).",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Abstract Method Syntax", detail: "'abstract returnType methodName(parameters);' - terminates with a semicolon." },
        { step: 2, title: "Body prohibition", detail: "Adding '{ ... }' to an abstract method causes a compile error: 'abstract methods cannot have a body'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Abstract methods must specify a return type (e.g. 'abstract int calculate();').",
          "B": "Incorrect. Abstract methods must have a valid identifier/name.",
          "C": "Correct! Abstract methods have only a signature ending with a semicolon; they cannot contain curly braces `{}` or a method body.",
          "D": "Incorrect. Abstract methods can accept parameters just like regular methods."
    },

    conceptKey: "Abstract methods have signatures and return types, but NO method body."
  },
  {
    id: 12,
    section: "Section A (1-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "What is the output?",
    code: `abstract class Shape { 
    abstract void draw(); 
}
class Circle extends Shape { 
    void draw() { 
        System.out.println("Circle"); 
    } 
}
public class Main {
    public static void main(String[] args) {
        Shape s = new Circle(); 
        s.draw();
    }
}`,
    options: [
      { key: "A", text: "Shape" },
      { key: "B", text: "Circle" },
      { key: "C", text: "Error" },
      { key: "D", text: "Nothing" }
    ],
    correct: "B",
    justification: "Circle implements draw(), and through dynamic method dispatch, Circle's draw() is executed on the object.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "Shape s = new Circle();", state: "Reference: Shape | Instance: Circle", desc: "Polymorphic reference creation. Circle implements abstract method draw()." },
        { step: 2, line: "s.draw();", state: "Dispatch to Circle.draw()", desc: "JVM finds Circle's concrete draw() implementation at runtime." },
        { step: 3, line: "System.out.println(\"Circle\")", state: "Output: Circle", desc: "Circle is printed to console." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'Shape' is the abstract class and its abstract method has no implementation.",
          "B": "Correct! Dynamic dispatch invokes the concrete draw() method in Circle, which prints 'Circle'.",
          "C": "Incorrect. Polymorphic assignment ('Shape s = new Circle();') is completely valid.",
          "D": "Incorrect. The print statement in Circle.draw() executes and produces output."
    },

    conceptKey: "Subclasses implement parent's abstract methods; polymorphic calls invoke the subclass implementation."
  },
  {
    id: 13,
    section: "Section A (1-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "Which keyword is used to declare an interface?",
    code: null,
    options: [
      { key: "A", text: "Interface" },
      { key: "B", text: "interface" },
      { key: "C", text: "implements" },
      { key: "D", text: "abstract" }
    ],
    correct: "B",
    justification: "'interface' (all lowercase) is the Java keyword for declaring an interface.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Case Sensitivity", detail: "Java is case-sensitive. 'Interface' with capital 'I' is an identifier/type name, not a keyword." },
        { step: 2, title: "Keyword", detail: "'interface' is the exact keyword." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Java is strictly case-sensitive; 'Interface' with a capital 'I' is not a valid keyword.",
          "B": "Correct! The lowercase keyword 'interface' is used to declare interfaces in Java.",
          "C": "Incorrect. 'implements' is used when a class implements an interface.",
          "D": "Incorrect. 'abstract' declares abstract classes or methods, not interfaces."
    },

    conceptKey: "Java keywords are strictly all lowercase ('interface')."
  },
  {
    id: 14,
    section: "Section A (1-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "A class uses which keyword to implement an interface?",
    code: null,
    options: [
      { key: "A", text: "extends" },
      { key: "B", text: "implements" },
      { key: "C", text: "inherits" },
      { key: "D", text: "interface" }
    ],
    correct: "B",
    justification: "Classes implement interfaces using the 'implements' keyword (e.g. `class Test implements MyInterface`).",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Class to Interface", detail: "Uses 'implements' keyword." },
        { step: 2, title: "Class to Class", detail: "Uses 'extends' keyword." },
        { step: 3, title: "Interface to Interface", detail: "Uses 'extends' keyword." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'extends' is used when a class extends another class, or an interface extends another interface.",
          "B": "Correct! A class uses 'implements' to implement one or more interfaces (e.g. `class Test implements Printable`).",
          "C": "Incorrect. 'inherits' is not a Java keyword.",
          "D": "Incorrect. 'interface' is used only for defining the interface declaration itself."
    },

    conceptKey: "Class implements Interface; Class extends Class; Interface extends Interface."
  },
  {
    id: 15,
    section: "Section A (1-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "What is the output?",
    code: `interface Printable { 
    void print(); 
}
class Test implements Printable { 
    public void print() { 
        System.out.println("Hello"); 
    } 
}
public class Main {
    public static void main(String[] args) {
        new Test().print();
    }
}`,
    options: [
      { key: "A", text: "Printable" },
      { key: "B", text: "Test" },
      { key: "C", text: "Hello" },
      { key: "D", text: "Error" }
    ],
    correct: "C",
    justification: "The implemented print() method in class Test prints 'Hello'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "new Test()", state: "Heap: Test instance created", desc: "Test properly implements Printable with public visibility." },
        { step: 2, line: ".print()", state: "Inside Test.print()", desc: "Invokes print() method on Test object." },
        { step: 3, line: "System.out.println(\"Hello\")", state: "Output: Hello", desc: "Prints 'Hello' to stdout." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'Printable' is the name of the interface, not the string printed by the method.",
          "B": "Incorrect. 'Test' is the name of the implementing class.",
          "C": "Correct! Test implements print() and prints 'Hello' when new Test().print() is called.",
          "D": "Incorrect. The class properly declares `public void print()`, matching interface requirements, so there is no compiler error."
    },

    conceptKey: "Interface methods are implicitly 'public abstract', so the implementing method in the class must be marked 'public'."
  },
  {
    id: 16,
    section: "Section A (1-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "Which keyword is used to create a user-defined package?",
    code: null,
    options: [
      { key: "A", text: "import" },
      { key: "B", text: "package" },
      { key: "C", text: "include" },
      { key: "D", text: "using" }
    ],
    correct: "B",
    justification: "The 'package' keyword at the top of a Java file is used to declare a package.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Declaration", detail: "Example: 'package mypackage;' defines the namespace and directory structure." },
        { step: 2, title: "Usage", detail: "'import' is used to import packages, while 'package' creates/declares them." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'import' brings existing packages/classes into scope; it does not declare a new package.",
          "B": "Correct! The 'package' keyword at the top of a file declares that the classes in that file belong to that package.",
          "C": "Incorrect. 'include' is a C/C++ preprocessor directive, not in Java.",
          "D": "Incorrect. 'using' is a C# directive, not in Java."
    },

    conceptKey: "'package' declares a package; 'import' imports classes from a package."
  },
  {
    id: 17,
    section: "Section A (1-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "Which package is automatically available in every Java program?",
    code: null,
    options: [
      { key: "A", text: "java.util" },
      { key: "B", text: "java.io" },
      { key: "C", text: "java.lang" },
      { key: "D", text: "java.net" }
    ],
    correct: "C",
    justification: "'java.lang' is implicitly imported into every Java compilation unit by default.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Default Package", detail: "java.lang contains core classes like String, Object, Math, System, Thread, Exception, etc." },
        { step: 2, title: "No import needed", detail: "You can write 'String s = \"hi\";' or 'System.out.println()' without an import statement because java.lang.* is auto-imported." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'java.util' requires explicit importing (e.g. `import java.util.*;`).",
          "B": "Incorrect. 'java.io' must be imported explicitly.",
          "C": "Correct! 'java.lang' contains fundamental classes (String, Object, System, Math, Thread) and is automatically imported into every Java file.",
          "D": "Incorrect. 'java.net' must be imported explicitly."
    },

    conceptKey: "'java.lang' is automatically imported into every Java program."
  },
  {
    id: 18,
    section: "Section A (1-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "Which keyword is used to use a class from another package?",
    code: null,
    options: [
      { key: "A", text: "include" },
      { key: "B", text: "using" },
      { key: "C", text: "import" },
      { key: "D", text: "package" }
    ],
    correct: "C",
    justification: "'import' makes classes and interfaces from other packages available by their simple names.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Syntax", detail: "'import java.util.ArrayList;' or 'import java.util.*;'." },
        { step: 2, title: "Comparison", detail: "C/C++ uses '#include', C# uses 'using', Java uses 'import'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'include' is not a Java keyword.",
          "B": "Incorrect. 'using' is used in C#, not in Java.",
          "C": "Correct! 'import' allows classes from other packages to be referenced by their simple class names.",
          "D": "Incorrect. 'package' is used to declare the package of the current file."
    },

    conceptKey: "Java uses 'import' to access external packages and classes."
  },
  {
    id: 19,
    section: "Section A (1-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "An interface can extend:",
    code: null,
    options: [
      { key: "A", text: "Only a class" },
      { key: "B", text: "Another interface" },
      { key: "C", text: "Only an abstract class" },
      { key: "D", text: "Nothing" }
    ],
    correct: "B",
    justification: "An interface can extend one or more other interfaces using the 'extends' keyword.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Interface Extension", detail: "Example: 'interface B extends A, C { }' is valid in Java." },
        { step: 2, title: "Restriction", detail: "An interface cannot extend or implement a class." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Interfaces cannot extend classes.",
          "B": "Correct! An interface can extend one or more other interfaces using the 'extends' keyword.",
          "C": "Incorrect. Interfaces cannot extend abstract classes.",
          "D": "Incorrect. Interfaces support inheritance from other interfaces."
    },

    conceptKey: "An interface can extend one or multiple interfaces."
  },
  {
    id: 20,
    section: "Section A (1-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "A Java class can implement:",
    code: null,
    options: [
      { key: "A", text: "Only one interface" },
      { key: "B", text: "Maximum two interfaces" },
      { key: "C", text: "Multiple interfaces" },
      { key: "D", text: "No interfaces" }
    ],
    correct: "C",
    justification: "Java supports multiple inheritance of type through interfaces; a class can implement multiple interfaces separated by commas.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Syntax", detail: "'class MyClass implements Interface1, Interface2, Interface3 { ... }'." },
        { step: 2, title: "Class Inheritance Limit", detail: "A class can extend only 1 class, but implement unlimited interfaces." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Java does not limit a class to only one interface.",
          "B": "Incorrect. There is no arbitrary limit of two interfaces.",
          "C": "Correct! A Java class can implement multiple interfaces separated by commas (e.g. `class C implements I1, I2, I3`).",
          "D": "Incorrect. Classes are fully capable of implementing interfaces."
    },

    conceptKey: "Java allows a class to implement multiple interfaces."
  },
  {
    id: 21,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "Which class represents an immutable sequence of characters?",
    code: null,
    options: [
      { key: "A", text: "String" },
      { key: "B", text: "StringBuffer" },
      { key: "C", text: "StringBuilder" },
      { key: "D", text: "StringTokenizer" }
    ],
    correct: "A",
    justification: "String objects are immutable in Java (their internal value cannot be changed once created). StringBuffer and StringBuilder are mutable.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "String", detail: "Immutable: operations like concat/replace return a new String object." },
        { step: 2, title: "StringBuffer & StringBuilder", detail: "Mutable: characters within the same memory buffer can be modified." }
      ]
    },
    optionAnalysis: {
          "A": "Correct! String objects are immutable in Java; their character sequence cannot be changed once created.",
          "B": "Incorrect. StringBuffer is mutable (its contents can be altered via append, insert, delete, etc.).",
          "C": "Incorrect. StringBuilder is also mutable.",
          "D": "Incorrect. StringTokenizer is a utility class for splitting strings, not a character sequence holder."
    },

    conceptKey: "String is immutable; StringBuffer and StringBuilder are mutable."
  },
  {
    id: 22,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `String s = "Java"; 
System.out.println(s.length());`,
    options: [
      { key: "A", text: "3" },
      { key: "B", text: "4" },
      { key: "C", text: "5" },
      { key: "D", text: "0" }
    ],
    correct: "B",
    justification: "\"Java\" contains 4 characters ('J', 'a', 'v', 'a'), so s.length() returns 4.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "String s = \"Java\";", state: "s -> \"Java\"", desc: "String literal placed in String Pool with 4 characters." },
        { step: 2, line: "s.length()", state: "Returns 4", desc: "Counts indices 0 ('J'), 1 ('a'), 2 ('v'), 3 ('a') = total length 4." },
        { step: 3, line: "System.out.println(...)", state: "Prints: 4", desc: "Prints 4 to stdout." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. The string has 4 characters, not 3.",
          "B": "Correct! \"Java\" contains 4 characters ('J', 'a', 'v', 'a'), so length() returns 4.",
          "C": "Incorrect. Index 0-3 means 4 total characters.",
          "D": "Incorrect. length() returns the positive integer count of characters."
    },

    conceptKey: "String length() returns the exact character count."
  },
  {
    id: 23,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `String s = "Computer"; 
System.out.println(s.charAt(3));`,
    options: [
      { key: "A", text: "C" },
      { key: "B", text: "o" },
      { key: "C", text: "p" },
      { key: "D", text: "m" }
    ],
    correct: "C",
    justification: "String indexing starts at 0: Index 0='C', 1='o', 2='m', 3='p'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "String s = \"Computer\";", state: "Index Map: 0:C, 1:o, 2:m, 3:p, 4:u, 5:t, 6:e, 7:r", desc: "String characters mapped to 0-based indices." },
        { step: 2, line: "s.charAt(3)", state: "'p'", desc: "Fetches character at index 3 which is 'p'." },
        { step: 3, line: "System.out.println(...)", state: "Prints: p", desc: "Outputs character 'p'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'C' is at index 0.",
          "B": "Incorrect. 'o' is at index 1.",
          "C": "Correct! String indexing starts at 0: 0='C', 1='o', 2='m', 3='p'. So charAt(3) returns 'p'.",
          "D": "Incorrect. 'm' is at index 2."
    },

    conceptKey: "Java Strings use zero-based indexing (0, 1, 2, 3...)."
  },
  {
    id: 24,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "Which method compares the contents of two String objects?",
    code: null,
    options: [
      { key: "A", text: "compare()" },
      { key: "B", text: "equals()" },
      { key: "C", text: "==()" },
      { key: "D", text: "same()" }
    ],
    correct: "B",
    justification: "The equals() method compares the actual character sequences/contents of two strings, whereas '==' compares reference addresses.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "equals()", detail: "Overridden in String class to perform deep character-by-character comparison." },
        { step: 2, title: "==", detail: "Operator (not method) that checks if both references point to the exact same memory address." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. compareTo() is used for lexicographical ordering, but equals() is the standard method for content equality.",
          "B": "Correct! equals() checks whether two String objects contain the identical sequence of characters.",
          "C": "Incorrect. '==' is an operator (not a method) and checks memory reference identity, not content.",
          "D": "Incorrect. same() is not a method in Java's String class."
    },

    conceptKey: "Use equals() for content comparison, '==' for reference comparison."
  },
  {
    id: 25,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `String s = "Hello"; 
s.concat(" World"); 
System.out.println(s);`,
    options: [
      { key: "A", text: "Hello World" },
      { key: "B", text: "World" },
      { key: "C", text: "Hello" },
      { key: "D", text: "Error" }
    ],
    correct: "C",
    justification: "String is immutable. The concat() method creates and returns a new String \"Hello World\", but because it was not assigned back to 's' (e.g. s = s.concat(...)), 's' still refers to \"Hello\".",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "String s = \"Hello\";", state: "s points to \"Hello\"", desc: "Reference 's' points to \"Hello\" in String Constant Pool." },
        { step: 2, line: "s.concat(\" World\");", state: "New String \"Hello World\" created in heap, unreferenced!", desc: "concat() produces a new String \"Hello World\", but its return value is discarded." },
        { step: 3, line: "System.out.println(s);", state: "s still points to \"Hello\"", desc: "Prints original untouched string: \"Hello\"." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Because String is immutable and the return value of concat() was not assigned back (`s = s.concat(...)`), 's' remains unchanged.",
          "B": "Incorrect. \"World\" was passed as an argument and not stored into 's'.",
          "C": "Correct! Since String is immutable, s.concat(\" World\") produces a new String that is discarded; 's' still holds \"Hello\".",
          "D": "Incorrect. The code compiles and runs without error."
    },

    conceptKey: "String methods do not modify the original string in-place because Strings are immutable."
  },
  {
    id: 26,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "Which class is synchronized?",
    code: null,
    options: [
      { key: "A", text: "String" },
      { key: "B", text: "StringBuilder" },
      { key: "C", text: "StringBuffer" },
      { key: "D", text: "StringTokenizer" }
    ],
    correct: "C",
    justification: "StringBuffer's methods are synchronized (thread-safe), while StringBuilder is non-synchronized (faster for single-threaded applications).",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "StringBuffer", detail: "Introduced in Java 1.0; methods use 'synchronized' keyword, making it thread-safe with overhead." },
        { step: 2, title: "StringBuilder", detail: "Introduced in Java 1.5; unsynchronized, not thread-safe, but faster." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. String does not provide synchronized mutation methods (it is immutable).",
          "B": "Incorrect. StringBuilder is deliberately unsynchronized for maximum performance in single-threaded environments.",
          "C": "Correct! StringBuffer has synchronized methods, making it thread-safe for multi-threaded environments.",
          "D": "Incorrect. StringTokenizer is not a synchronized string buffer."
    },

    conceptKey: "StringBuffer = Thread-Safe (Synchronized); StringBuilder = Not Synchronized (Faster)."
  },
  {
    id: 27,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "Which class is generally preferred for faster string modification in a single-threaded program?",
    code: null,
    options: [
      { key: "A", text: "String" },
      { key: "B", text: "StringBuilder" },
      { key: "C", text: "StringBuffer" },
      { key: "D", text: "StringTokenizer" }
    ],
    correct: "B",
    justification: "StringBuilder is mutable and unsynchronized, so it does not incur thread synchronization overhead and is faster.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Single-thread speed", detail: "Since synchronization locks are not needed in single-threaded contexts, StringBuilder outperforms StringBuffer." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. String creates new objects upon modification and is inefficient for frequent modifications.",
          "B": "Correct! StringBuilder is mutable and lacks thread synchronization overhead, making it significantly faster in single-threaded code.",
          "C": "Incorrect. StringBuffer incurs synchronization locking overhead on every method call.",
          "D": "Incorrect. StringTokenizer is used for parsing, not general string modification."
    },

    conceptKey: "StringBuilder is preferred for single-threaded string manipulations for performance."
  },
  {
    id: 28,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `StringBuilder s = new StringBuilder("Java"); 
s.append(" Lab"); 
System.out.println(s);`,
    options: [
      { key: "A", text: "Java" },
      { key: "B", text: "Lab" },
      { key: "C", text: "Java Lab" },
      { key: "D", text: "Error" }
    ],
    correct: "C",
    justification: "append() modifies the StringBuilder in-place by appending \" Lab\" to \"Java\", yielding \"Java Lab\".",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "StringBuilder s = new StringBuilder(\"Java\");", state: "s buffer = ['J','a','v','a']", desc: "Creates mutable buffer containing \"Java\"." },
        { step: 2, line: "s.append(\" Lab\");", state: "s buffer = ['J','a','v','a',' ','L','a','b']", desc: "Mutates buffer in-place by appending \" Lab\"." },
        { step: 3, line: "System.out.println(s);", state: "Prints: Java Lab", desc: "Outputs \"Java Lab\"." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. StringBuilder is mutable, so append() modifies the existing object directly.",
          "B": "Incorrect. \"Lab\" is appended to \"Java\", not replacing it.",
          "C": "Correct! s.append(\" Lab\") mutates the buffer in-place to \"Java Lab\".",
          "D": "Incorrect. StringBuilder append() is completely valid."
    },

    conceptKey: "StringBuilder/StringBuffer methods mutate the object directly."
  },
  {
    id: 29,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "Which method reverses a StringBuffer?",
    code: null,
    options: [
      { key: "A", text: "reverse()" },
      { key: "B", text: "rev()" },
      { key: "C", text: "reverseString()" },
      { key: "D", text: "invert()" }
    ],
    correct: "A",
    justification: "'reverse()' reverses the sequence of characters in the StringBuffer/StringBuilder.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Method Signature", detail: "'public synchronized StringBuffer reverse()' reverses the character array in-place." }
      ]
    },
    optionAnalysis: {
          "A": "Correct! reverse() is the built-in method in StringBuffer and StringBuilder to reverse character order in-place.",
          "B": "Incorrect. 'rev()' does not exist in Java standard library.",
          "C": "Incorrect. 'reverseString()' does not exist.",
          "D": "Incorrect. 'invert()' does not exist."
    },

    conceptKey: "Use reverse() on StringBuffer / StringBuilder."
  },
  {
    id: 30,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `StringBuffer s = new StringBuffer("ABC"); 
s.reverse(); 
System.out.println(s);`,
    options: [
      { key: "A", text: "ABC" },
      { key: "B", text: "BCA" },
      { key: "C", text: "CBA" },
      { key: "D", text: "Error" }
    ],
    correct: "C",
    justification: "\"ABC\" reversed is \"CBA\".",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "StringBuffer s = new StringBuffer(\"ABC\");", state: "s buffer: \"ABC\"", desc: "Initializes buffer with 'A', 'B', 'C'." },
        { step: 2, line: "s.reverse();", state: "s buffer: \"CBA\"", desc: "Reverses character sequence in place." },
        { step: 3, line: "System.out.println(s);", state: "Prints: CBA", desc: "Prints reversed string \"CBA\"." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. \"ABC\" is the original unreversed string.",
          "B": "Incorrect. \"BCA\" is a circular shift, not a reverse.",
          "C": "Correct! StringBuffer.reverse() reverses \"ABC\" in-place to \"CBA\".",
          "D": "Incorrect. The code compiles and executes cleanly."
    },

    conceptKey: "reverse() alters the StringBuffer in place."
  },
  {
    id: 31,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "Which class is used to divide a string into tokens?",
    code: null,
    options: [
      { key: "A", text: "StringSplit" },
      { key: "B", text: "StringTokenizer" },
      { key: "C", text: "StringBuffer" },
      { key: "D", text: "Token" }
    ],
    correct: "B",
    justification: "StringTokenizer (found in java.util package) breaks a string into tokens based on delimiters.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "StringTokenizer Class", detail: "Part of java.util; parses strings into words/tokens using default or custom delimiter characters." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'StringSplit' is not a class; String.split() is a method.",
          "B": "Correct! StringTokenizer (in java.util) breaks a string into tokens based on specified or default delimiters.",
          "C": "Incorrect. StringBuffer is for mutable character sequences, not tokenizing.",
          "D": "Incorrect. 'Token' is not a built-in Java utility class."
    },

    conceptKey: "StringTokenizer is in java.util to tokenize strings."
  },
  {
    id: 32,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "Which method checks whether more tokens are available?",
    code: null,
    options: [
      { key: "A", text: "hasMoreTokens()" },
      { key: "B", text: "moreTokens()" },
      { key: "C", text: "isToken()" },
      { key: "D", text: "hasToken()" }
    ],
    correct: "A",
    justification: "'hasMoreTokens()' returns true if there are more tokens available in the tokenizer string.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "hasMoreTokens()", detail: "Returns boolean: true if remaining tokens exist, false if exhausted." },
        { step: 2, title: "Also hasMoreElements()", detail: "Implements Enumeration interface, so hasMoreElements() also works, but hasMoreTokens() is the primary method." }
      ]
    },
    optionAnalysis: {
          "A": "Correct! hasMoreTokens() returns true if at least one more token exists in the tokenizer.",
          "B": "Incorrect. 'moreTokens()' is not a valid method.",
          "C": "Incorrect. 'isToken()' is not a valid method.",
          "D": "Incorrect. 'hasToken()' is not a valid method."
    },

    conceptKey: "StringTokenizer uses hasMoreTokens() to test for available tokens."
  },
  {
    id: 33,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `String s = "Java"; 
System.out.println(s.toUpperCase());`,
    options: [
      { key: "A", text: "java" },
      { key: "B", text: "JAVA" },
      { key: "C", text: "Java" },
      { key: "D", text: "Error" }
    ],
    correct: "B",
    justification: "toUpperCase() converts all characters in the string to uppercase, returning \"JAVA\".",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "s.toUpperCase()", state: "Converts 'J'->'J', 'a'->'A', 'v'->'V', 'a'->'A'", desc: "Returns uppercase string \"JAVA\"." },
        { step: 2, line: "System.out.println(...)", state: "Prints: JAVA", desc: "Outputs \"JAVA\"." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. \"java\" is lowercase.",
          "B": "Correct! toUpperCase() converts all lowercase letters to uppercase, producing \"JAVA\".",
          "C": "Incorrect. \"Java\" is the original mixed-case string.",
          "D": "Incorrect. toUpperCase() is a standard method and does not error."
    },

    conceptKey: "toUpperCase() returns a new uppercase string."
  },
  {
    id: 34,
    section: "Section A (1-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "Which method returns the String representation of an object?",
    code: null,
    options: [
      { key: "A", text: "getString()" },
      { key: "B", text: "convertString()" },
      { key: "C", text: "toString()" },
      { key: "D", text: "string()" }
    ],
    correct: "C",
    justification: "'toString()' is defined in the Object class (root of Java hierarchy) and returns the string representation of any object.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Object.toString()", detail: "Default implementation returns 'ClassName@hexHashCode'. Can be overridden by any class." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'getString()' is not the universal Object method.",
          "B": "Incorrect. 'convertString()' does not exist.",
          "C": "Correct! toString() is defined in java.lang.Object and returns a string representation of any object.",
          "D": "Incorrect. 'string()' is not a Java method."
    },

    conceptKey: "toString() is the standard method on all Java objects."
  },
  {
    id: 35,
    section: "Section A (1-Mark)",
    topic: "Exception Handling",
    question: "Which keyword is used to handle an exception?",
    code: null,
    options: [
      { key: "A", text: "try" },
      { key: "B", text: "catch" },
      { key: "C", text: "throw" },
      { key: "D", text: "throws" }
    ],
    correct: "B",
    justification: "'catch' block handles the exception thrown by the enclosed 'try' block.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "try", detail: "Guards / encloses risky code." },
        { step: 2, title: "catch", detail: "Handles / catches the generated exception." },
        { step: 3, title: "throw", detail: "Explicitly throws an exception object." },
        { step: 4, title: "throws", detail: "Declares exceptions in method signature." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'try' defines the block of code that is monitored for exceptions.",
          "B": "Correct! 'catch' defines the block where the thrown exception is received and handled.",
          "C": "Incorrect. 'throw' is used to explicitly throw an exception object.",
          "D": "Incorrect. 'throws' is used in method signatures to declare possible exceptions."
    },

    conceptKey: "'catch' is the block where exception handling logic resides."
  },
  {
    id: 36,
    section: "Section A (1-Mark)",
    topic: "Exception Handling",
    question: "Which block contains code that may generate an exception?",
    code: null,
    options: [
      { key: "A", text: "catch" },
      { key: "B", text: "finally" },
      { key: "C", text: "try" },
      { key: "D", text: "throw" }
    ],
    correct: "C",
    justification: "Potentially exception-generating (risky) code is placed inside the 'try' block.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Try Block Purpose", detail: "Monitors code execution for errors/exceptions and routes thrown exceptions to appropriate catch blocks." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'catch' handles exceptions that were already generated.",
          "B": "Incorrect. 'finally' executes cleanup code after try/catch.",
          "C": "Correct! The 'try' block encloses code that may potentially throw an exception.",
          "D": "Incorrect. 'throw' is a statement keyword, not a block enclosure."
    },

    conceptKey: "'try' encloses code that may throw exceptions."
  },
  {
    id: 37,
    section: "Section A (1-Mark)",
    topic: "Exception Handling",
    question: "Which block normally executes whether an exception occurs or not?",
    code: null,
    options: [
      { key: "A", text: "try" },
      { key: "B", text: "catch" },
      { key: "C", text: "finally" },
      { key: "D", text: "throw" }
    ],
    correct: "C",
    justification: "'finally' block always executes after try/catch, regardless of whether an exception was thrown or handled.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Finally guarantee", detail: "Executes even if try finishes normally, even if catch triggers, and even if a return statement is encountered (unless System.exit() is invoked)." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'try' might not finish executing if an exception occurs halfway through.",
          "B": "Incorrect. 'catch' only executes if a matching exception is thrown.",
          "C": "Correct! The 'finally' block is guaranteed to execute whether an exception is thrown, caught, or not thrown at all.",
          "D": "Incorrect. 'throw' is used to throw an exception."
    },

    conceptKey: "'finally' always executes for cleanup operations."
  },
  {
    id: 38,
    section: "Section A (1-Mark)",
    topic: "Exception Handling",
    question: "What is the output?",
    code: `try { 
    int x = 10 / 0; 
} catch (ArithmeticException e) { 
    System.out.println("Error"); 
}`,
    options: [
      { key: "A", text: "0" },
      { key: "B", text: "10" },
      { key: "C", text: "Error" },
      { key: "D", text: "No output" }
    ],
    correct: "C",
    justification: "Division by zero (10 / 0) throws ArithmeticException at runtime, which is caught by the catch block and prints 'Error'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "int x = 10 / 0;", state: "Throws ArithmeticException (/ by zero)", desc: "Integer division by zero causes JVM to throw ArithmeticException." },
        { step: 2, line: "catch (ArithmeticException e)", state: "Exception matches catch parameter", desc: "Control immediately transfers to catch block." },
        { step: 3, line: "System.out.println(\"Error\")", state: "Prints: Error", desc: "Outputs 'Error'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 10 / 0 does not evaluate to 0; it throws an ArithmeticException.",
          "B": "Incorrect. 10 is the numerator, not the result.",
          "C": "Correct! Integer division by zero throws ArithmeticException, which is caught by the catch block, printing 'Error'.",
          "D": "Incorrect. The catch block executes its println statement."
    },

    conceptKey: "Integer division by zero throws ArithmeticException."
  },
  {
    id: 39,
    section: "Section A (1-Mark)",
    topic: "Exception Handling",
    question: "Which exception is generated by division by zero for integers?",
    code: null,
    options: [
      { key: "A", text: "IOException" },
      { key: "B", text: "ArithmeticException" },
      { key: "C", text: "NullPointerException" },
      { key: "D", text: "NumberFormatException" }
    ],
    correct: "B",
    justification: "Integer division by zero produces java.lang.ArithmeticException.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "ArithmeticException", detail: "Unchecked exception thrown for exceptional arithmetic conditions such as integer division by zero." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. IOException is for input/output errors.",
          "B": "Correct! Dividing an integer by zero throws java.lang.ArithmeticException.",
          "C": "Incorrect. NullPointerException occurs when invoking members on a null reference.",
          "D": "Incorrect. NumberFormatException occurs when parsing an invalid numeric string."
    },

    conceptKey: "ArithmeticException handles arithmetic anomalies like / by 0."
  },
  {
    id: 40,
    section: "Section A (1-Mark)",
    topic: "Exception Handling",
    question: "What is the output?",
    code: `try { 
    System.out.println("A"); 
} finally { 
    System.out.println("B"); 
}`,
    options: [
      { key: "A", text: "A" },
      { key: "B", text: "B" },
      { key: "C", text: "A followed by B" },
      { key: "D", text: "Error" }
    ],
    correct: "C",
    justification: "The try block prints 'A' without any exception, and then the finally block executes and prints 'B'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "System.out.println(\"A\");", state: "Prints: A", desc: "Try block runs without error." },
        { step: 2, line: "finally { System.out.println(\"B\"); }", state: "Prints: B", desc: "Finally block runs immediately after try." },
        { step: 3, line: "Result", state: "A followed by B", desc: "Both lines execute in sequence." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Finally block executes after try and prints 'B'.",
          "B": "Incorrect. The try block executes first and prints 'A'.",
          "C": "Correct! The try block prints 'A', then finally executes and prints 'B'.",
          "D": "Incorrect. No exception occurs; compilation and execution succeed."
    },

    conceptKey: "A try-finally structure runs try, then runs finally."
  },
  {
    id: 41,
    section: "Section A (1-Mark)",
    topic: "Exception Handling",
    question: "Which keyword is used to explicitly generate an exception?",
    code: null,
    options: [
      { key: "A", text: "throws" },
      { key: "B", text: "throw" },
      { key: "C", text: "catch" },
      { key: "D", text: "exception" }
    ],
    correct: "B",
    justification: "'throw' explicitly raises/throws an exception instance (e.g. `throw new Exception();`).",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "throw vs throws", detail: "'throw' is used inside method body followed by an instance (`throw new MyException()`). 'throws' is used in method signature followed by exception class names." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'throws' declares exceptions in a method signature.",
          "B": "Correct! 'throw' explicitly throws an exception instance (e.g. `throw new Exception();`).",
          "C": "Incorrect. 'catch' catches exceptions.",
          "D": "Incorrect. 'exception' is not a keyword."
    },

    conceptKey: "'throw' initiates an exception throw."
  },
  {
    id: 42,
    section: "Section A (1-Mark)",
    topic: "Exception Handling",
    question: "Which keyword declares exceptions in a method signature?",
    code: null,
    options: [
      { key: "A", text: "throw" },
      { key: "B", text: "throws" },
      { key: "C", text: "catch" },
      { key: "D", text: "try" }
    ],
    correct: "B",
    justification: "'throws' is used in the method signature to indicate which checked exceptions the method might pass to callers.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Syntax", detail: "'void readFile() throws IOException, SQLException { ... }'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'throw' is used within method bodies.",
          "B": "Correct! 'throws' is added to method headers to declare exceptions that may propagate out.",
          "C": "Incorrect. 'catch' is a block, not part of a method signature.",
          "D": "Incorrect. 'try' is a block."
    },

    conceptKey: "'throws' is part of method signature declaration."
  },
  {
    id: 43,
    section: "Section A (1-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "Which package contains the ArrayList class?",
    code: null,
    options: [
      { key: "A", text: "java.lang" },
      { key: "B", text: "java.io" },
      { key: "C", text: "java.util" },
      { key: "D", text: "java.collection" }
    ],
    correct: "C",
    justification: "ArrayList belongs to the Java Collections Framework located in 'java.util'.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Location", detail: "java.util.ArrayList is imported with 'import java.util.ArrayList;' or 'import java.util.*;'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. java.lang does not contain ArrayList.",
          "B": "Incorrect. java.io contains stream and file classes.",
          "C": "Correct! ArrayList belongs to the Java Collections Framework in package 'java.util'.",
          "D": "Incorrect. 'java.collection' is not a valid standard Java package."
    },

    conceptKey: "ArrayList is defined in java.util package."
  },
  {
    id: 44,
    section: "Section A (1-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "Which interface is implemented by ArrayList?",
    code: null,
    options: [
      { key: "A", text: "Set" },
      { key: "B", text: "List" },
      { key: "C", text: "Map" },
      { key: "D", text: "Queue" }
    ],
    correct: "B",
    justification: "ArrayList implements the java.util.List interface (as well as RandomAccess, Cloneable, Serializable).",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Hierarchy", detail: "Iterable -> Collection -> List -> ArrayList." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Set represents unique collections (e.g. HashSet).",
          "B": "Correct! ArrayList implements the java.util.List interface (ordered, indexed collection).",
          "C": "Incorrect. Map is for key-value pairs.",
          "D": "Incorrect. Queue is for FIFO queues."
    },

    conceptKey: "ArrayList implements the List interface."
  },
  {
    id: 45,
    section: "Section A (1-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "Which method adds an element to an ArrayList?",
    code: null,
    options: [
      { key: "A", text: "insert()" },
      { key: "B", text: "add()" },
      { key: "C", text: "put()" },
      { key: "D", text: "append()" }
    ],
    correct: "B",
    justification: "'add()' is the standard Collection/List method to insert an element into an ArrayList.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Usage", detail: "'list.add(element)' appends to the end; 'list.add(index, element)' inserts at index. 'put()' is for Map." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'insert()' is not a List method.",
          "B": "Correct! 'add()' is the standard List/Collection method to insert elements into an ArrayList.",
          "C": "Incorrect. 'put()' is used in Maps.",
          "D": "Incorrect. 'append()' is used in StringBuilder/StringBuffer."
    },

    conceptKey: "Use add() to insert items into an ArrayList."
  },
  {
    id: 46,
    section: "Section A (1-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "What is the output?",
    code: `ArrayList<Integer> a = new ArrayList<>(); 
a.add(10); 
a.add(20); 
a.add(30); 
System.out.println(a.size());`,
    options: [
      { key: "A", text: "2" },
      { key: "B", text: "3" },
      { key: "C", text: "30" },
      { key: "D", text: "60" }
    ],
    correct: "B",
    justification: "Three elements (10, 20, 30) were added to the list, so size() returns 3.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "a.add(10);", state: "list: [10], size: 1", desc: "Appends 10." },
        { step: 2, line: "a.add(20);", state: "list: [10, 20], size: 2", desc: "Appends 20." },
        { step: 3, line: "a.add(30);", state: "list: [10, 20, 30], size: 3", desc: "Appends 30." },
        { step: 4, line: "a.size()", state: "Returns 3", desc: "size() counts total elements in list." },
        { step: 5, line: "System.out.println(...)", state: "Prints: 3", desc: "Outputs 3." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 3 items were added, not 2.",
          "B": "Correct! The ArrayList contains 3 elements (10, 20, 30), so size() returns 3.",
          "C": "Incorrect. 30 is the value of the 3rd element, not the size.",
          "D": "Incorrect. 60 is the sum of elements, not the size."
    },

    conceptKey: "size() returns number of elements stored in the ArrayList."
  },
  {
    id: 47,
    section: "Section A (1-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "What is the output?",
    code: `ArrayList<String> a = new ArrayList<>(); 
a.add("Java"); 
a.add("Python"); 
System.out.println(a.get(1));`,
    options: [
      { key: "A", text: "Java" },
      { key: "B", text: "Python" },
      { key: "C", text: "1" },
      { key: "D", text: "Error" }
    ],
    correct: "B",
    justification: "ArrayList uses 0-based indexing: index 0 is \"Java\" and index 1 is \"Python\".",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "a.add(\"Java\");", state: "index 0 -> \"Java\"", desc: "Stores \"Java\" at index 0." },
        { step: 2, line: "a.add(\"Python\");", state: "index 1 -> \"Python\"", desc: "Stores \"Python\" at index 1." },
        { step: 3, line: "a.get(1)", state: "\"Python\"", desc: "get(1) retrieves element at index 1." },
        { step: 4, line: "System.out.println(...)", state: "Prints: Python", desc: "Outputs \"Python\"." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. \"Java\" is at index 0.",
          "B": "Correct! With 0-based indexing, index 0 is \"Java\" and index 1 is \"Python\". get(1) returns \"Python\".",
          "C": "Incorrect. 1 is the index, not the element value.",
          "D": "Incorrect. Index 1 is within bounds (size is 2)."
    },

    conceptKey: "ArrayList.get(index) retrieves element at 0-based index."
  },
  {
    id: 48,
    section: "Section A (1-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "What is the output?",
    code: `ArrayList<Integer> a = new ArrayList<>(); 
a.add(10); 
a.add(20); 
a.add(30); 
a.remove(1); 
System.out.println(a);`,
    options: [
      { key: "A", text: "[10, 20]" },
      { key: "B", text: "[20, 30]" },
      { key: "C", text: "[10, 30]" },
      { key: "D", text: "[30]" }
    ],
    correct: "C",
    justification: "remove(1) removes the element at index 1 (which is 20). The remaining elements are 10 and 30.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "add(10), add(20), add(30)", state: "list: [10 (idx 0), 20 (idx 1), 30 (idx 2)]", desc: "List populated with 3 elements." },
        { step: 2, line: "a.remove(1);", state: "list: [10, 30]", desc: "Removes element at index 1 (value 20). Element 30 shifts to index 1." },
        { step: 3, line: "System.out.println(a);", state: "Prints: [10, 30]", desc: "List toString formats elements inside square brackets." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. remove(1) removes the item at index 1 (value 20), not index 2.",
          "B": "Incorrect. Element 10 at index 0 remains in the list.",
          "C": "Correct! Removing index 1 deletes 20; the list retains [10, 30].",
          "D": "Incorrect. Only 1 element was removed, leaving 2 elements."
    },

    conceptKey: "remove(int index) removes element at specified index and shifts following elements left."
  },
  {
    id: 49,
    section: "Section A (1-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "Which method checks whether an ArrayList contains a particular element?",
    code: null,
    options: [
      { key: "A", text: "exists()" },
      { key: "B", text: "contains()" },
      { key: "C", text: "search()" },
      { key: "D", text: "find()" }
    ],
    correct: "B",
    justification: "'contains()' checks whether the ArrayList contains the specified element and returns a boolean.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Method definition", detail: "'public boolean contains(Object o)' returns true if and only if this list contains at least one element e such that (o==null ? e==null : o.equals(e))." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'exists()' is not a standard List method.",
          "B": "Correct! contains() checks if the specified element exists in the ArrayList.",
          "C": "Incorrect. 'search()' is not an ArrayList method.",
          "D": "Incorrect. 'find()' is not a standard List method."
    },

    conceptKey: "contains() checks for presence in Collection/List."
  },
  {
    id: 50,
    section: "Section A (1-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "What is the output?",
    code: `ArrayList<String> a = new ArrayList<>(); 
a.add("A"); 
a.add("B"); 
System.out.println(a.contains("A"));`,
    options: [
      { key: "A", text: "A" },
      { key: "B", text: "B" },
      { key: "C", text: "true" },
      { key: "D", text: "false" }
    ],
    correct: "C",
    justification: "\"A\" is present in the ArrayList, so contains(\"A\") returns boolean true.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "a.add(\"A\"); a.add(\"B\");", state: "list = [\"A\", \"B\"]", desc: "Adds two strings." },
        { step: 2, line: "a.contains(\"A\")", state: "Evaluates to true", desc: "Searches list for \"A\" via equals() and finds it at index 0." },
        { step: 3, line: "System.out.println(...)", state: "Prints: true", desc: "Outputs boolean true." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. contains() returns a boolean, not the element itself.",
          "B": "Incorrect. contains() returns a boolean.",
          "C": "Correct! \"A\" is in the list, so contains(\"A\") returns boolean true.",
          "D": "Incorrect. \"A\" is present, so false is not returned."
    },

    conceptKey: "contains() returns boolean true/false."
  },
  {
    id: 51,
    section: "Section B (2-Mark)",
    topic: "Inheritance",
    question: "What is the output?",
    code: `class Parent { 
    int x = 5; 
} 
class Child extends Parent { 
    int x = 10; 
    void display() { 
        System.out.println(x + " " + super.x); 
    } 
} 
public class Main {
    public static void main(String[] args) {
        new Child().display();
    }
}`,
    options: [
      { key: "A", text: "5 10" },
      { key: "B", text: "10 5" },
      { key: "C", text: "10 10" },
      { key: "D", text: "5 5" }
    ],
    correct: "B",
    justification: "Inside Child, 'x' refers to Child's own field (10), while 'super.x' refers to the inherited Parent field (5). The result is '10 5'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "new Child().display()", state: "Heap object has Parent.x=5 and Child.x=10", desc: "Object of Child created with shadowed variable x." },
        { step: 2, line: "x", state: "Evaluates to 10", desc: "Child's local instance variable x shadows Parent's x." },
        { step: 3, line: "super.x", state: "Evaluates to 5", desc: "'super.x' explicitly queries the Parent's field." },
        { step: 4, line: "x + \" \" + super.x", state: "\"10 5\"", desc: "String concatenation results in \"10 5\"." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. In Child, 'x' refers to Child's x (10) and 'super.x' refers to Parent's x (5).",
          "B": "Correct! 'x' evaluates to Child.x (10) and 'super.x' evaluates to Parent.x (5), outputting '10 5'.",
          "C": "Incorrect. super.x is 5, not 10.",
          "D": "Incorrect. Child.x is 10, not 5."
    },

    conceptKey: "'x' gets the child field; 'super.x' accesses the shadowed parent field."
  },
  {
    id: 52,
    section: "Section B (2-Mark)",
    topic: "Inheritance",
    question: "What is the output?",
    code: `class A { 
    A() { 
        System.out.println("A"); 
    } 
} 
class B extends A { 
    B() { 
        System.out.println("B"); 
    } 
} 
public class Main {
    public static void main(String[] args) {
        new B();
    }
}`,
    options: [
      { key: "A", text: "B A" },
      { key: "B", text: "A B" },
      { key: "C", text: "A only" },
      { key: "D", text: "B only" }
    ],
    correct: "B",
    justification: "When a subclass object is instantiated, the superclass constructor executes first (via implicit `super()`), followed by the subclass constructor. Thus, 'A' is printed first, then 'B'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "new B();", state: "Call B's constructor", desc: "First line of B() has an implicit super() call." },
        { step: 2, line: "super() -> A() constructor", state: "Prints: A", desc: "Superclass A constructor executes and prints 'A'." },
        { step: 3, line: "B() constructor body", state: "Prints: B", desc: "Subclass B constructor finishes and prints 'B'." },
        { step: 4, line: "Total Output", state: "A\\nB", desc: "Output order is A followed by B." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Parent constructor runs before Child constructor.",
          "B": "Correct! Superclass constructor A() executes first (printing 'A'), followed by subclass B() (printing 'B').",
          "C": "Incorrect. B's constructor also executes.",
          "D": "Incorrect. A's constructor is invoked via super() before B's body runs."
    },

    conceptKey: "Constructor chaining always executes parent constructors before child constructors."
  },
  {
    id: 53,
    section: "Section B (2-Mark)",
    topic: "Inheritance",
    question: "Which statement is true for the given code?",
    code: `class A { 
    final void display() { 
        System.out.println("A"); 
    } 
} 
class B extends A { 
    void display() { 
        System.out.println("B"); 
    } 
}`,
    options: [
      { key: "A", text: "It prints A" },
      { key: "B", text: "It prints B" },
      { key: "C", text: "Compilation error" },
      { key: "D", text: "Runtime error" }
    ],
    correct: "C",
    justification: "A method declared as 'final' in a superclass cannot be overridden in a subclass. Attempting to override it causes a Compilation Error.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, line: "final void display() in class A", state: "Marked final", desc: "Class A marks display() as final (cannot be overridden)." },
        { step: 2, line: "void display() in class B", state: "Compilation Error", desc: "Compiler error: 'display() in B cannot override display() in A; overridden method is final'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. The code fails at compile-time.",
          "B": "Incorrect. The code fails at compile-time.",
          "C": "Correct! display() is declared 'final' in class A and cannot be overridden in subclass B; this causes a Compilation Error.",
          "D": "Incorrect. The error is caught at compile-time, not runtime."
    },

    conceptKey: "Overriding a 'final' method produces a compile-time error."
  },
  {
    id: 54,
    section: "Section B (2-Mark)",
    topic: "Inheritance",
    question: "What is the output?",
    code: `class A { 
    void show() { System.out.println("A"); } 
} 
class B extends A { 
    void show() { System.out.println("B"); } 
} 
class C extends B { 
    void show() { System.out.println("C"); } 
} 
public class Main {
    public static void main(String[] args) {
        A obj = new C(); 
        obj.show();
    }
}`,
    options: [
      { key: "A", text: "A" },
      { key: "B", text: "B" },
      { key: "C", text: "C" },
      { key: "D", text: "Compilation error" }
    ],
    correct: "C",
    justification: "Multi-level inheritance with dynamic method dispatch. The runtime object is of type 'C', so C's overridden show() method is executed.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "A obj = new C();", state: "Reference: A | Actual Heap Object: C", desc: "Upcasting instance of C to reference type A." },
        { step: 2, line: "obj.show();", state: "Virtual method lookup on C instance", desc: "JVM checks C's method table, finding C's show()." },
        { step: 3, line: "C.show() executes", state: "Prints: C", desc: "Outputs 'C'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Dynamic dispatch checks the actual object type (C), not the reference type (A).",
          "B": "Incorrect. Class C overrides show(), superseding B's show().",
          "C": "Correct! Object is an instance of C (`new C()`), so C's overridden show() executes and prints 'C'.",
          "D": "Incorrect. Multi-level inheritance and upcasting compile without issues."
    },

    conceptKey: "Runtime polymorphism resolves to the most specific override in the actual instantiated class."
  },
  {
    id: 55,
    section: "Section B (2-Mark)",
    topic: "Inheritance",
    question: "Which statement is correct regarding Java inheritance?",
    code: null,
    options: [
      { key: "A", text: "A class can extend multiple classes" },
      { key: "B", text: "A class can extend only one class" },
      { key: "C", text: "An interface cannot be extended" },
      { key: "D", text: "A class cannot implement interfaces" }
    ],
    correct: "B",
    justification: "Java allows single class inheritance; multiple inheritance of type is achieved through interfaces.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Single Inheritance Rule", detail: "Java forbids 'class C extends A, B' to avoid the Diamond Problem." },
        { step: 2, title: "Interfaces", detail: "A class can implement multiple interfaces: 'class C implements I1, I2'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Java does not support multiple class inheritance.",
          "B": "Correct! In Java, a class can extend only one direct superclass (single class inheritance).",
          "C": "Incorrect. Interfaces can extend other interfaces.",
          "D": "Incorrect. Classes can implement interfaces."
    },

    conceptKey: "Java does not support multiple class inheritance (only single class inheritance)."
  },
  {
    id: 56,
    section: "Section B (2-Mark)",
    topic: "Inheritance",
    question: "What is the output?",
    code: `class A { 
    void display() { 
        System.out.println("Parent"); 
    } 
} 
class B extends A { 
    void display() { 
        super.display(); 
        System.out.println("Child"); 
    } 
} 
public class Main {
    public static void main(String[] args) {
        new B().display();
    }
}`,
    options: [
      { key: "A", text: "Child Parent" },
      { key: "B", text: "Parent Child" },
      { key: "C", text: "Parent" },
      { key: "D", text: "Child" }
    ],
    correct: "B",
    justification: "super.display() in B executes A's display() first, printing 'Parent'. Then the next line in B prints 'Child'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "new B().display()", state: "Enters B.display()", desc: "Calls B's display method." },
        { step: 2, line: "super.display();", state: "Enters A.display() -> Prints: Parent", desc: "super delegates execution to A.display(), which outputs 'Parent'." },
        { step: 3, line: "System.out.println(\"Child\");", state: "Prints: Child", desc: "Executes remaining statement in B.display(), outputting 'Child'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. super.display() is called before the println(\"Child\") in B.",
          "B": "Correct! super.display() executes A's display() first (printing 'Parent'), then B prints 'Child'.",
          "C": "Incorrect. 'Child' is also printed.",
          "D": "Incorrect. 'Parent' is printed first due to the super call."
    },

    conceptKey: "'super.method()' explicitly invokes the superclass method before continuing."
  },
  {
    id: 57,
    section: "Section B (2-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "Which statement is correct regarding abstract classes?",
    code: null,
    options: [
      { key: "A", text: "An abstract class must contain only abstract methods" },
      { key: "B", text: "An abstract class can contain both abstract and concrete methods" },
      { key: "C", text: "An abstract class cannot have constructors" },
      { key: "D", text: "An abstract class must be final" }
    ],
    correct: "B",
    justification: "An abstract class in Java can have 0 or more abstract methods and can also have concrete (fully implemented) methods, constructors, and instance variables.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Flexibility of Abstract Classes", detail: "Unlike traditional interfaces (prior to Java 8), abstract classes can have constructors, instance state, and full concrete methods alongside abstract methods." },
        { step: 2, title: "Contradiction Note", detail: "An abstract class can NEVER be final (final prevents extension, while abstract requires extension)." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Abstract classes can have 0 or more abstract methods and can contain concrete methods.",
          "B": "Correct! Abstract classes can contain both abstract methods and fully implemented (concrete) methods.",
          "C": "Incorrect. Abstract classes CAN have constructors.",
          "D": "Incorrect. Abstract classes cannot be final because final prohibits extension."
    },

    conceptKey: "Abstract classes can mix abstract and concrete methods, and can have constructors."
  },
  {
    id: 58,
    section: "Section B (2-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "What is the output?",
    code: `abstract class A { 
    void display() { 
        System.out.println("Hello"); 
    } 
} 
class B extends A { } 

public class Main {
    public static void main(String[] args) {
        new B().display();
    }
}`,
    options: [
      { key: "A", text: "Error" },
      { key: "B", text: "Nothing" },
      { key: "C", text: "Hello" },
      { key: "D", text: "B" }
    ],
    correct: "C",
    justification: "B inherits the concrete display() method from abstract superclass A. Calling new B().display() prints 'Hello'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "class B extends A { }", state: "B is concrete", desc: "A has no abstract methods, so B does not need to implement anything." },
        { step: 2, line: "new B().display()", state: "Inherited display() invoked", desc: "Calls inherited concrete method display() from class A." },
        { step: 3, line: "System.out.println(\"Hello\")", state: "Prints: Hello", desc: "Outputs 'Hello'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. B inherits concrete methods from abstract class A normally.",
          "B": "Incorrect. The inherited display() method executes.",
          "C": "Correct! Subclass B inherits concrete display() from A; calling display() prints 'Hello'.",
          "D": "Incorrect. display() prints 'Hello', not 'B'."
    },

    conceptKey: "Subclasses inherit concrete methods from abstract parent classes without needing to override them."
  },
  {
    id: 59,
    section: "Section B (2-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "What happens if a concrete class does not implement all abstract methods of its superclass?",
    code: null,
    options: [
      { key: "A", text: "It becomes an interface" },
      { key: "B", text: "It must be declared abstract" },
      { key: "C", text: "Compilation succeeds normally" },
      { key: "D", text: "It becomes final" }
    ],
    correct: "B",
    justification: "A subclass inheriting abstract methods must either implement all of them or declare itself as 'abstract'; otherwise, compilation fails.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Compiler Rule", detail: "If class B extends abstract class A with unimplemented abstract methods, B inherits those abstract methods. Thus B contains abstract methods and must be marked 'abstract'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. A class cannot automatically become an interface.",
          "B": "Correct! If a subclass does not implement all inherited abstract methods, it must declare itself as 'abstract'.",
          "C": "Incorrect. Concrete classes cannot leave abstract methods unimplemented.",
          "D": "Incorrect. An abstract class cannot be final."
    },

    conceptKey: "If a subclass does not implement all abstract methods, it must be marked 'abstract'."
  },
  {
    id: 60,
    section: "Section B (2-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "What is the output?",
    code: `interface A { 
    int X = 10; 
} 
class Test implements A { 
    public static void main(String[] args) { 
        System.out.println(A.X); 
    } 
}`,
    options: [
      { key: "A", text: "0" },
      { key: "B", text: "10" },
      { key: "C", text: "null" },
      { key: "D", text: "Compilation error" }
    ],
    correct: "B",
    justification: "All variables declared inside an interface are implicitly 'public static final'. Thus A.X is accessible statically and prints 10.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "interface A { int X = 10; }", state: "Implicitly: public static final int X = 10;", desc: "Interface fields are constants and static." },
        { step: 2, line: "System.out.println(A.X);", state: "Reads static constant A.X (10)", desc: "Static field accessed directly via interface name." },
        { step: 3, line: "Output", state: "Prints: 10", desc: "Prints 10 to stdout." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Interface field X was initialized to 10.",
          "B": "Correct! Interface fields are implicitly 'public static final', so A.X is a static constant equal to 10.",
          "C": "Incorrect. Primitive int fields cannot be null.",
          "D": "Incorrect. Accessing interface constants statically is valid."
    },

    conceptKey: "Interface fields are implicitly 'public static final'."
  },
  {
    id: 61,
    section: "Section B (2-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "Which statement about interface variables is correct?",
    code: null,
    options: [
      { key: "A", text: "They can be modified by implementing classes" },
      { key: "B", text: "They are automatically public static final" },
      { key: "C", text: "They are automatically private" },
      { key: "D", text: "They must be initialized inside a constructor" }
    ],
    correct: "B",
    justification: "Every field declared in an interface is implicitly 'public', 'static', and 'final' (a constant).",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Modifiers in Interfaces", detail: "Even if you just write 'int count = 5;', Java automatically treats it as 'public static final int count = 5;'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Interface variables are final constants and cannot be re-assigned.",
          "B": "Correct! All variables in an interface are implicitly public, static, and final.",
          "C": "Incorrect. Interface fields cannot be private.",
          "D": "Incorrect. Interfaces cannot contain instance constructors; fields are initialized at declaration."
    },

    conceptKey: "Interface variables cannot be modified because they are constants (final)."
  },
  {
    id: 62,
    section: "Section B (2-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "What is the output?",
    code: `interface A { void show(); } 
interface B { void display(); } 
class C implements A, B { 
    public void show() { 
        System.out.println("Show"); 
    } 
    public void display() { 
        System.out.println("Display"); 
    } 
} 
public class Main {
    public static void main(String[] args) {
        C obj = new C(); 
        obj.show(); 
        obj.display();
    }
}`,
    options: [
      { key: "A", text: "Show" },
      { key: "B", text: "Display" },
      { key: "C", text: "Show followed by Display" },
      { key: "D", text: "Compilation error" }
    ],
    correct: "C",
    justification: "Class C implements both interfaces A and B properly. obj.show() prints 'Show' and obj.display() prints 'Display'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "C obj = new C();", state: "Instance of C created", desc: "Implements show() and display() with public access." },
        { step: 2, line: "obj.show();", state: "Prints: Show", desc: "Executes C's show() method." },
        { step: 3, line: "obj.display();", state: "Prints: Display", desc: "Executes C's display() method." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Both show() and display() are called in sequence.",
          "B": "Incorrect. show() is called first.",
          "C": "Correct! C implements both interfaces; obj.show() prints 'Show' and obj.display() prints 'Display'.",
          "D": "Incorrect. Implementing multiple interfaces is valid in Java."
    },

    conceptKey: "A class can implement multiple interfaces by fulfilling all abstract methods."
  },
  {
    id: 63,
    section: "Section B (2-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "Which statement correctly represents interface inheritance?",
    code: null,
    options: [
      { key: "A", text: "interface B implements A" },
      { key: "B", text: "interface B extends A" },
      { key: "C", text: "class B extends interface A" },
      { key: "D", text: "interface B inherits A" }
    ],
    correct: "B",
    justification: "An interface inherits from another interface using the 'extends' keyword (e.g. `interface B extends A`).",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Syntax", detail: "'interface ChildInterface extends ParentInterface { ... }'." },
        { step: 2, title: "Note", detail: "An interface cannot 'implement' another interface; it 'extends' it." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. An interface cannot 'implement' another interface; it extends it.",
          "B": "Correct! An interface inherits from another interface using the 'extends' keyword (e.g. `interface B extends A`).",
          "C": "Incorrect. A class cannot extend an interface; it must implement it.",
          "D": "Incorrect. 'inherits' is not a Java keyword."
    },

    conceptKey: "Interfaces extend other interfaces; classes implement interfaces."
  },
  {
    id: 64,
    section: "Section B (2-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "Which statement correctly imports ArrayList?",
    code: null,
    options: [
      { key: "A", text: "include java.util.ArrayList;" },
      { key: "B", text: "using java.util.ArrayList;" },
      { key: "C", text: "import java.util.ArrayList;" },
      { key: "D", text: "package java.util.ArrayList;" }
    ],
    correct: "C",
    justification: "Java uses the 'import' keyword followed by the package and class name, ending with a semicolon.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Import syntax", detail: "'import <package_name>.<class_name>;' -> 'import java.util.ArrayList;'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'include' is not a Java keyword.",
          "B": "Incorrect. 'using' is C#, not Java.",
          "C": "Correct! `import java.util.ArrayList;` is the correct Java syntax.",
          "D": "Incorrect. 'package' is used to declare a package name, not to import external classes."
    },

    conceptKey: "Use 'import' statements to import classes in Java."
  },
  {
    id: 65,
    section: "Section B (2-Mark)",
    topic: "Abstract Methods & Classes, Packages & Interfaces",
    question: "What is the purpose of a package in Java?",
    code: null,
    options: [
      { key: "A", text: "To execute a program" },
      { key: "B", text: "To group related classes and interfaces" },
      { key: "C", text: "To create objects" },
      { key: "D", text: "To handle exceptions" }
    ],
    correct: "B",
    justification: "Packages organize related classes and interfaces into namespaces, prevent naming conflicts, and provide package-private access control.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Namespace management", detail: "Allows two different classes to share the same name if placed in different packages (e.g. java.util.Date and java.sql.Date)." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Programs are executed via main methods, not packages.",
          "B": "Correct! Packages group related classes and interfaces together, providing namespaces and access protection.",
          "C": "Incorrect. Objects are created using the 'new' keyword.",
          "D": "Incorrect. Exception handling is done via try-catch."
    },

    conceptKey: "Packages group related classes/interfaces and prevent naming collisions."
  },
  {
    id: 66,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "Which package contains StringTokenizer?",
    code: null,
    options: [
      { key: "A", text: "java.lang" },
      { key: "B", text: "java.io" },
      { key: "C", text: "java.util" },
      { key: "D", text: "java.text" }
    ],
    correct: "C",
    justification: "StringTokenizer is a legacy utility class located in the 'java.util' package (`java.util.StringTokenizer`).",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Package hierarchy", detail: "java.util holds utility classes including Collections, Scanner, Random, and StringTokenizer." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. StringTokenizer is not in java.lang.",
          "B": "Incorrect. StringTokenizer is not in java.io.",
          "C": "Correct! StringTokenizer belongs to the 'java.util' utility package.",
          "D": "Incorrect. java.text contains formatting classes like SimpleDateFormat."
    },

    conceptKey: "StringTokenizer belongs to java.util."
  },
  {
    id: 67,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `String s = "Java"; 
s = s + " Programming"; 
System.out.println(s);`,
    options: [
      { key: "A", text: "Java" },
      { key: "B", text: "Programming" },
      { key: "C", text: "Java Programming" },
      { key: "D", text: "Compilation error" }
    ],
    correct: "C",
    justification: "Concatenation creates a new String object with content \"Java Programming\", and this new reference is reassigned back to variable 's'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "String s = \"Java\";", state: "s -> \"Java\"", desc: "s initially points to \"Java\"." },
        { step: 2, line: "s = s + \" Programming\";", state: "s -> \"Java Programming\"", desc: "Operator + creates new string \"Java Programming\" in heap; s is updated to point to this new object." },
        { step: 3, line: "System.out.println(s);", state: "Prints: Java Programming", desc: "Outputs \"Java Programming\"." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 's' was reassigned to the concatenated result.",
          "B": "Incorrect. \"Java\" was prefixed to \" Programming\".",
          "C": "Correct! String concatenation creates \"Java Programming\" and assigns it back to 's'.",
          "D": "Incorrect. String concatenation with '+' is completely valid."
    },

    conceptKey: "Reassigning the variable updates the reference to point to the newly created concatenated String."
  },
  {
    id: 68,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `String s = "Hello"; 
System.out.println(s.substring(1, 4));`,
    options: [
      { key: "A", text: "Hel" },
      { key: "B", text: "ell" },
      { key: "C", text: "ello" },
      { key: "D", text: "Hell" }
    ],
    correct: "B",
    justification: "substring(beginIndex, endIndex) extracts characters from beginIndex (inclusive) up to endIndex (exclusive). Indices: 0='H', 1='e', 2='l', 3='l', 4='o'. Indices 1, 2, 3 give 'ell'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "String s = \"Hello\";", state: "0:H, 1:e, 2:l, 3:l, 4:o", desc: "Characters indexed 0 to 4." },
        { step: 2, line: "s.substring(1, 4)", state: "Takes indices 1, 2, 3 -> 'e', 'l', 'l'", desc: "Begin index 1 is included; end index 4 is excluded." },
        { step: 3, line: "Result", state: "Prints: ell", desc: "Outputs \"ell\"." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'Hel' would be substring(0, 3).",
          "B": "Correct! substring(1, 4) starts at index 1 ('e') and ends before index 4 ('o'), giving 'ell'.",
          "C": "Incorrect. 'ello' includes index 4.",
          "D": "Incorrect. 'Hell' starts at index 0."
    },

    conceptKey: "substring(start, end) includes 'start' and excludes 'end' (range is [start, end-1])."
  },
  {
    id: 69,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `String s = "Java"; 
System.out.println(s.indexOf('a'));`,
    options: [
      { key: "A", text: "0" },
      { key: "B", text: "1" },
      { key: "C", text: "2" },
      { key: "D", text: "3" }
    ],
    correct: "B",
    justification: "indexOf('a') returns the index of the first occurrence of 'a'. In \"Java\", index 0 is 'J' and index 1 is the first 'a'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "\"Java\"", state: "0:J, 1:a, 2:v, 3:a", desc: "Indexes of characters." },
        { step: 2, line: "s.indexOf('a')", state: "Finds 'a' first at index 1", desc: "Returns index 1." },
        { step: 3, line: "System.out.println(...)", state: "Prints: 1", desc: "Outputs 1." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Index 0 is 'J'.",
          "B": "Correct! In \"Java\", the first 'a' is located at index 1 (0:J, 1:a).",
          "C": "Incorrect. Index 2 is 'v'.",
          "D": "Incorrect. Index 3 is the second 'a'; indexOf returns the first occurrence."
    },

    conceptKey: "indexOf() searches from left to right and returns the first matching index."
  },
  {
    id: 70,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `String s = "JAVA"; 
System.out.println(s.equalsIgnoreCase("java"));`,
    options: [
      { key: "A", text: "true" },
      { key: "B", text: "false" },
      { key: "C", text: "JAVA" },
      { key: "D", text: "Error" }
    ],
    correct: "A",
    justification: "equalsIgnoreCase() compares two strings character-by-character ignoring upper/lower case differences. \"JAVA\" and \"java\" match, returning true.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "s.equalsIgnoreCase(\"java\")", state: "'JAVA' vs 'java' case-insensitively", desc: "J=j, A=a, V=v, A=a -> All match." },
        { step: 2, line: "System.out.println(...)", state: "Prints: true", desc: "Prints true." }
      ]
    },
    optionAnalysis: {
          "A": "Correct! equalsIgnoreCase() performs case-insensitive comparison; \"JAVA\" and \"java\" match.",
          "B": "Incorrect. Case differences are ignored by equalsIgnoreCase.",
          "C": "Incorrect. The method returns a boolean, not a String.",
          "D": "Incorrect. equalsIgnoreCase is a standard method."
    },

    conceptKey: "equalsIgnoreCase() performs case-insensitive string comparison."
  },
  {
    id: 71,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `String s = "Java"; 
System.out.println(s.replace('a', 'o'));`,
    options: [
      { key: "A", text: "Jova" },
      { key: "B", text: "Javo" },
      { key: "C", text: "Java" },
      { key: "D", text: "Jovo" }
    ],
    correct: "D",
    justification: "replace(oldChar, newChar) replaces ALL occurrences of oldChar with newChar. Both 'a' characters at index 1 and 3 are replaced with 'o', resulting in \"Jovo\".",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "String s = \"Java\";", state: "Indices: J, a, v, a", desc: "Original string." },
        { step: 2, line: "s.replace('a', 'o')", state: "'J' + 'o' + 'v' + 'o' = \"Jovo\"", desc: "Replaces every 'a' with 'o'." },
        { step: 3, line: "System.out.println(...)", state: "Prints: Jovo", desc: "Outputs \"Jovo\"." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. replace(char, char) replaces ALL occurrences of 'a', not just the first.",
          "B": "Incorrect. Both 'a' characters must be replaced.",
          "C": "Incorrect. The string is modified.",
          "D": "Correct! replace('a', 'o') replaces both 'a' occurrences at index 1 and 3, yielding \"Jovo\"."
    },

    conceptKey: "replace(char, char) replaces ALL occurrences of the target character."
  },
  {
    id: 72,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "Which statement best explains String immutability?",
    code: null,
    options: [
      { key: "A", text: "A String can never be used again" },
      { key: "B", text: "The contents of an existing String object cannot be changed" },
      { key: "C", text: "Strings cannot be compared" },
      { key: "D", text: "Strings cannot be concatenated" }
    ],
    correct: "B",
    justification: "String immutability means once a String object is created in heap memory, its character sequence cannot be modified. Any modification creates a brand new String object.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Immutability definition", detail: "The underlying char/byte array inside String is final and private with no mutator methods." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Immutable strings can be reused infinitely.",
          "B": "Correct! String immutability means the state/character content of an existing String object cannot be altered after instantiation.",
          "C": "Incorrect. Strings can be compared using equals().",
          "D": "Incorrect. Strings can be concatenated (producing new String objects)."
    },

    conceptKey: "String immutability means the state/content of the String object cannot change."
  },
  {
    id: 73,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `String a = "Java"; 
String b = new String("Java"); 
System.out.println(a == b);`,
    options: [
      { key: "A", text: "true" },
      { key: "B", text: "false" },
      { key: "C", text: "Java" },
      { key: "D", text: "Compilation error" }
    ],
    correct: "B",
    justification: "'==' compares memory addresses (references). 'a' refers to the String constant pool instance, while 'b' refers to a distinct new object created in the heap via 'new String()'. Therefore, a == b is false.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "String a = \"Java\";", state: "a -> String Pool memory address @101", desc: "Literal placed in String Pool." },
        { step: 2, line: "String b = new String(\"Java\");", state: "b -> Separate Heap memory address @202", desc: "'new' explicitly creates a separate object in Heap." },
        { step: 3, line: "a == b", state: "@101 == @202 -> false", desc: "Checks reference identity; addresses differ." },
        { step: 4, line: "System.out.println(...)", state: "Prints: false", desc: "Outputs false." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. '==' checks reference memory identity; 'a' is in the String Pool while 'b' is a new Heap object.",
          "B": "Correct! 'a == b' is false because they point to two different memory locations.",
          "C": "Incorrect. '==' produces boolean false, not string \"Java\".",
          "D": "Incorrect. Comparing string references with '==' compiles normally."
    },

    conceptKey: "'==' checks memory reference equality; 'new String()' creates a new heap instance."
  },
  {
    id: 74,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `String a = "Java"; 
String b = new String("Java"); 
System.out.println(a.equals(b));`,
    options: [
      { key: "A", text: "true" },
      { key: "B", text: "false" },
      { key: "C", text: "Error" },
      { key: "D", text: "null" }
    ],
    correct: "A",
    justification: "equals() compares the character sequence/values of the two strings. Since both contain \"Java\", a.equals(b) returns true.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "a.equals(b)", state: "\"Java\" equals \"Java\"", desc: "Compares content character-by-character regardless of memory address." },
        { step: 2, line: "System.out.println(...)", state: "Prints: true", desc: "Outputs true." }
      ]
    },
    optionAnalysis: {
          "A": "Correct! equals() compares character contents; both contain \"Java\", so it returns true.",
          "B": "Incorrect. The contents are identical.",
          "C": "Incorrect. No error occurs.",
          "D": "Incorrect. Neither string is null."
    },

    conceptKey: "equals() checks value equality, ignoring reference location."
  },
  {
    id: 75,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `StringBuilder sb = new StringBuilder("ABCDE"); 
sb.delete(1, 3); 
System.out.println(sb);`,
    options: [
      { key: "A", text: "ABC" },
      { key: "B", text: "ADE" },
      { key: "C", text: "ABE" },
      { key: "D", text: "ACDE" }
    ],
    correct: "B",
    justification: "delete(start, end) deletes characters from start index (inclusive) to end index (exclusive). In \"ABCDE\": index 1 is 'B', index 2 is 'C', and index 3 ('D') is excluded. Thus 'B' and 'C' are removed, leaving \"ADE\".",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "sb = \"ABCDE\"", state: "0:A, 1:B, 2:C, 3:D, 4:E", desc: "Initial StringBuilder buffer." },
        { step: 2, line: "sb.delete(1, 3);", state: "Removes index 1 ('B') and index 2 ('C')", desc: "Characters from [1, 3) deleted." },
        { step: 3, line: "Remaining string", state: "\"ADE\"", desc: "sb becomes \"ADE\"." },
        { step: 4, line: "System.out.println(sb);", state: "Prints: ADE", desc: "Outputs \"ADE\"." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. delete(1, 3) removes index 1 and 2.",
          "B": "Correct! delete(1, 3) removes characters at index 1 ('B') and index 2 ('C'), leaving \"ADE\".",
          "C": "Incorrect. 'B' is removed.",
          "D": "Incorrect. 'C' is removed."
    },

    conceptKey: "StringBuilder.delete(start, end) removes characters from [start, end - 1]."
  },
  {
    id: 76,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `StringBuffer sb = new StringBuffer("Java"); 
sb.insert(2, "XX"); 
System.out.println(sb);`,
    options: [
      { key: "A", text: "JavaXX" },
      { key: "B", text: "JaXXva" },
      { key: "C", text: "XXJava" },
      { key: "D", text: "JXXava" }
    ],
    correct: "B",
    justification: "insert(offset, str) inserts the string at the specified 0-based offset. In \"Java\": 0='J', 1='a', 2='v', 3='a'. Inserting \"XX\" at index 2 places \"XX\" between 'a' (index 1) and 'v' (index 2), producing \"JaXXva\".",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "sb = \"Java\"", state: "0:'J', 1:'a', 2:'v', 3:'a'", desc: "Original buffer." },
        { step: 2, line: "sb.insert(2, \"XX\");", state: "\"Ja\" + \"XX\" + \"va\" = \"JaXXva\"", desc: "Inserts \"XX\" right at index 2." },
        { step: 3, line: "System.out.println(sb);", state: "Prints: JaXXva", desc: "Outputs \"JaXXva\"." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Inserting at index 2 inserts after index 1 ('a'), not at the end.",
          "B": "Correct! \"XX\" is inserted at offset 2 (between 'a' at index 1 and 'v' at index 2), creating \"JaXXva\".",
          "C": "Incorrect. That would be insert(0, \"XX\").",
          "D": "Incorrect. That would be insert(1, \"XX\")."
    },

    conceptKey: "insert(offset, string) inserts characters at the exact index offset."
  },
  {
    id: 77,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "Which statement is correct?",
    code: null,
    options: [
      { key: "A", text: "StringBuilder is immutable" },
      { key: "B", text: "StringBuffer is immutable" },
      { key: "C", text: "StringBuilder and StringBuffer are mutable" },
      { key: "D", text: "String is mutable" }
    ],
    correct: "C",
    justification: "Both StringBuilder and StringBuffer allow in-place modification of their character sequences (they are mutable), whereas String is immutable.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Mutability comparison", detail: "String = Immutable (read-only buffer). StringBuffer / StringBuilder = Mutable (growable character array)." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. StringBuilder is mutable.",
          "B": "Incorrect. StringBuffer is mutable.",
          "C": "Correct! Both StringBuilder and StringBuffer are mutable character sequences.",
          "D": "Incorrect. String is immutable."
    },

    conceptKey: "StringBuilder and StringBuffer are mutable character sequences."
  },
  {
    id: 78,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "Which is generally preferred when thread synchronization is not required?",
    code: null,
    options: [
      { key: "A", text: "String" },
      { key: "B", text: "StringBuffer" },
      { key: "C", text: "StringBuilder" },
      { key: "D", text: "StringTokenizer" }
    ],
    correct: "C",
    justification: "StringBuilder is unsynchronized and avoids locking overhead, making it faster and preferred for single-threaded applications.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Efficiency", detail: "StringBuffer methods acquire monitor locks which slows down performance in single-threaded code. StringBuilder omits synchronization." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. String is immutable and slow for repeated modifications.",
          "B": "Incorrect. StringBuffer is synchronized and incurs locking overhead.",
          "C": "Correct! StringBuilder is unsynchronized and faster, making it ideal for single-threaded usage.",
          "D": "Incorrect. StringTokenizer is for tokenizing, not string building."
    },

    conceptKey: "Use StringBuilder for fast single-threaded string manipulations."
  },
  {
    id: 79,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "What is the output?",
    code: `StringTokenizer st = new StringTokenizer("Java Programming Language"); 
System.out.println(st.countTokens());`,
    options: [
      { key: "A", text: "2" },
      { key: "B", text: "3" },
      { key: "C", text: "4" },
      { key: "D", text: "20" }
    ],
    correct: "B",
    justification: "By default, StringTokenizer uses whitespace (space, tab, newline) as delimiter. The string has 3 words (\"Java\", \"Programming\", \"Language\"), so countTokens() returns 3.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "new StringTokenizer(\"Java Programming Language\")", state: "Tokens: [\"Java\", \"Programming\", \"Language\"]", desc: "Splits on whitespace delimiter by default." },
        { step: 2, line: "st.countTokens()", state: "Returns 3", desc: "Calculates number of remaining tokens." },
        { step: 3, line: "System.out.println(...)", state: "Prints: 3", desc: "Outputs 3." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. There are 3 words separated by spaces.",
          "B": "Correct! StringTokenizer splits by whitespace into 3 tokens: [\"Java\", \"Programming\", \"Language\"].",
          "C": "Incorrect. There are only 3 tokens.",
          "D": "Incorrect. countTokens() counts words, not character length."
    },

    conceptKey: "StringTokenizer uses whitespace by default; countTokens() counts remaining tokens."
  },
  {
    id: 80,
    section: "Section B (2-Mark)",
    topic: "Strings, StringBuffer, StringBuilder & StringTokenizer",
    question: "Which method retrieves the next token from a StringTokenizer?",
    code: null,
    options: [
      { key: "A", text: "getToken()" },
      { key: "B", text: "next()" },
      { key: "C", text: "nextToken()" },
      { key: "D", text: "getNextToken()" }
    ],
    correct: "C",
    justification: "'nextToken()' returns the next String token from the StringTokenizer instance.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Method name", detail: "'public String nextToken()' advances the pointer and returns the next token string." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'getToken()' does not exist.",
          "B": "Incorrect. 'next()' is used in Scanner and Iterator.",
          "C": "Correct! nextToken() retrieves the next string token and advances the tokenizer position.",
          "D": "Incorrect. 'getNextToken()' does not exist."
    },

    conceptKey: "nextToken() consumes and returns the next token."
  },
  {
    id: 81,
    section: "Section B (2-Mark)",
    topic: "Exception Handling",
    question: "What is the output?",
    code: `try { 
    int a = 10; 
    int b = 0; 
    System.out.println(a / b); 
} catch (ArithmeticException e) { 
    System.out.println("Cannot divide"); 
}`,
    options: [
      { key: "A", text: "0" },
      { key: "B", text: "10" },
      { key: "C", text: "Cannot divide" },
      { key: "D", text: "Compilation error" }
    ],
    correct: "C",
    justification: "Dividing 10 by 0 throws ArithmeticException, caught by the catch block which outputs 'Cannot divide'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "int a = 10; int b = 0;", state: "a=10, b=0", desc: "Initializes variables." },
        { step: 2, line: "System.out.println(a / b);", state: "Throws ArithmeticException (/ by zero)", desc: "Division by 0 occurs; execution halts before println." },
        { step: 3, line: "catch (ArithmeticException e)", state: "Catch matched", desc: "Catches ArithmeticException." },
        { step: 4, line: "System.out.println(\"Cannot divide\");", state: "Prints: Cannot divide", desc: "Outputs 'Cannot divide'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 10/0 throws an exception before any numeric result is computed.",
          "B": "Incorrect. ArithmeticException is thrown.",
          "C": "Correct! Division by zero throws ArithmeticException, which is caught to print 'Cannot divide'.",
          "D": "Incorrect. Division by zero is a runtime exception, not a compile error."
    },

    conceptKey: "ArithmeticException is caught by the matching catch handler."
  },
  {
    id: 82,
    section: "Section B (2-Mark)",
    topic: "Exception Handling",
    question: "What is the output?",
    code: `try { 
    int a[] = {1, 2, 3}; 
    System.out.println(a[5]); 
} catch (Exception e) { 
    System.out.println("Exception"); 
}`,
    options: [
      { key: "A", text: "3" },
      { key: "B", text: "5" },
      { key: "C", text: "Exception" },
      { key: "D", text: "Compilation error" }
    ],
    correct: "C",
    justification: "Array 'a' has 3 elements (valid indices 0, 1, 2). Accessing a[5] throws ArrayIndexOutOfBoundsException, which is a subclass of Exception, so it is caught and 'Exception' is printed.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "int a[] = {1, 2, 3};", state: "Valid indices: 0, 1, 2", desc: "Array of size 3 initialized." },
        { step: 2, line: "System.out.println(a[5]);", state: "Throws ArrayIndexOutOfBoundsException", desc: "Index 5 is >= array length 3." },
        { step: 3, line: "catch (Exception e)", state: "Polymorphic catch matches", desc: "ArrayIndexOutOfBoundsException is an Exception subclass." },
        { step: 4, line: "System.out.println(\"Exception\");", state: "Prints: Exception", desc: "Outputs 'Exception'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. a[5] is out of bounds.",
          "B": "Incorrect. 5 is the index requested.",
          "C": "Correct! Accessing a[5] on an array of length 3 throws ArrayIndexOutOfBoundsException, which is caught by `catch (Exception e)` to print 'Exception'.",
          "D": "Incorrect. Array indexing errors are thrown at runtime."
    },

    conceptKey: "Superclass 'catch (Exception e)' catches any subclass exception thrown."
  },
  {
    id: 83,
    section: "Section B (2-Mark)",
    topic: "Exception Handling",
    question: "What is the output?",
    code: `try { 
    System.out.println("A"); 
    int x = 10 / 0; 
    System.out.println("B"); 
} catch (ArithmeticException e) { 
    System.out.println("C"); 
}`,
    options: [
      { key: "A", text: "A B C" },
      { key: "B", text: "A C" },
      { key: "C", text: "C only" },
      { key: "D", text: "A B" }
    ],
    correct: "B",
    justification: "'A' prints first. Then 10/0 throws ArithmeticException, so line 'System.out.println(\"B\")' is skipped. The catch block executes and prints 'C'. Result: 'A C'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "System.out.println(\"A\");", state: "Prints: A", desc: "First statement executes successfully." },
        { step: 2, line: "int x = 10 / 0;", state: "Throws ArithmeticException", desc: "Exception immediately terminates try block execution." },
        { step: 3, line: "System.out.println(\"B\");", state: "SKIPPED", desc: "Never reached due to exception jump." },
        { step: 4, line: "catch block -> System.out.println(\"C\");", state: "Prints: C", desc: "Catch block runs and outputs 'C'." },
        { step: 5, line: "Total output", state: "A\\nC", desc: "Prints 'A' followed by 'C'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 'B' is skipped because 10/0 throws an exception on the preceding line.",
          "B": "Correct! 'A' prints first. Then 10/0 throws ArithmeticException, skipping 'B'. The catch block prints 'C'. Result: 'A C'.",
          "C": "Incorrect. 'A' executes successfully before the exception.",
          "D": "Incorrect. 'B' is never reached."
    },

    conceptKey: "Code after an exception in a try block is skipped immediately."
  },
  {
    id: 84,
    section: "Section B (2-Mark)",
    topic: "Exception Handling",
    question: "What is the output?",
    code: `try { 
    System.out.println("Try"); 
} catch (Exception e) { 
    System.out.println("Catch"); 
} finally { 
    System.out.println("Finally"); 
}`,
    options: [
      { key: "A", text: "Try" },
      { key: "B", text: "Catch Finally" },
      { key: "C", text: "Try Finally" },
      { key: "D", text: "Try Catch Finally" }
    ],
    correct: "C",
    justification: "No exception occurs in the try block, so 'Try' is printed, the catch block is skipped, and the finally block executes printing 'Finally'. Result: 'Try Finally'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "try { System.out.println(\"Try\"); }", state: "Prints: Try", desc: "Runs try block successfully." },
        { step: 2, line: "catch block", state: "SKIPPED", desc: "No exception occurred, so catch is bypassed." },
        { step: 3, line: "finally { System.out.println(\"Finally\"); }", state: "Prints: Finally", desc: "Finally always runs." },
        { step: 4, line: "Total output", state: "Try\\nFinally", desc: "Outputs 'Try' and 'Finally'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Finally block executes after try.",
          "B": "Incorrect. Try executes first; catch is skipped because no exception occurred.",
          "C": "Correct! Try prints 'Try'. No exception occurs, so catch is skipped. Finally executes and prints 'Finally'. Result: 'Try Finally'.",
          "D": "Incorrect. Catch only executes if an exception is thrown."
    },

    conceptKey: "Catch is skipped when no exception is thrown; finally executes always."
  },
  {
    id: 85,
    section: "Section B (2-Mark)",
    topic: "Exception Handling",
    question: "Which statement correctly describes throw and throws?",
    code: null,
    options: [
      { key: "A", text: "Both are used only for catching exceptions" },
      { key: "B", text: "throw explicitly throws an exception, while throws declares possible exceptions" },
      { key: "C", text: "throws creates an exception object" },
      { key: "D", text: "throw is used only in method declarations" }
    ],
    correct: "B",
    justification: "'throw' explicitly raises an exception object inside code, whereas 'throws' is used in a method signature to declare that the method might throw exceptions to its caller.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "throw", detail: "Used within method body: `throw new RuntimeException(\"error\");`." },
        { step: 2, title: "throws", detail: "Used in method header: `void doWork() throws IOException { ... }`." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. throw and throws have distinct roles in throwing and declaring exceptions.",
          "B": "Correct! 'throw' explicitly throws an exception instance, while 'throws' declares potential exceptions in a method signature.",
          "C": "Incorrect. 'throws' does not create objects.",
          "D": "Incorrect. 'throw' is used inside method bodies."
    },

    conceptKey: "'throw' throws an exception instance; 'throws' declares exception types in signature."
  },
  {
    id: 86,
    section: "Section B (2-Mark)",
    topic: "Exception Handling",
    question: "What happens in the following code?",
    code: `static void test() throws Exception { 
    throw new Exception(); 
}`,
    options: [
      { key: "A", text: "Exception is automatically ignored" },
      { key: "B", text: "The method declares that it may throw an Exception" },
      { key: "C", text: "Compilation is always successful without handling the exception" },
      { key: "D", text: "throws catches the exception" }
    ],
    correct: "B",
    justification: "'throws Exception' in the method declaration signals to any caller that the method may propagate a checked Exception.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Checked Exception Rule", detail: "Since 'Exception' is checked, Java requires the method either to catch it or declare it in its 'throws' clause." },
        { step: 2, title: "Caller Responsibility", detail: "Any caller calling test() must handle or re-declare Exception." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Exceptions are not ignored unless caught in an empty catch block.",
          "B": "Correct! 'throws Exception' in the method declaration tells callers that this method may propagate a checked Exception.",
          "C": "Incorrect. Callers must handle or declare checked exceptions.",
          "D": "Incorrect. 'throws' declares, it does not catch."
    },

    conceptKey: "'throws' clause tells callers that they must handle or propagate the declared exception."
  },
  {
    id: 87,
    section: "Section B (2-Mark)",
    topic: "Exception Handling",
    question: "Which catch block should generally appear first?",
    code: `catch(________ e) { 
    // block 1
} catch(Exception e) { 
    // block 2
}`,
    options: [
      { key: "A", text: "Object" },
      { key: "B", text: "Throwable" },
      { key: "C", text: "A specific exception such as ArithmeticException" },
      { key: "D", text: "Exception" }
    ],
    correct: "C",
    justification: "In multi-catch hierarchies, more specific (subclass) exception types must appear before more general (superclass) exception types, otherwise the specific catch block is unreachable (compiler error).",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Rule of Precedence", detail: "Subclass exceptions (like ArithmeticException) must be placed before superclass exceptions (like Exception)." },
        { step: 2, title: "Unreachable Code", detail: "If catch(Exception) were first, it would catch all exceptions, making any subsequent subclass catch block unreachable." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. Object is not a Throwable subclass.",
          "B": "Incorrect. Throwable is the root class of all exceptions and would hide all catch blocks below it.",
          "C": "Correct! Specific subclass exceptions (like ArithmeticException) must appear before general superclass exceptions (like Exception) to avoid unreachable code errors.",
          "D": "Incorrect. Putting Exception first would catch everything and make specific catch blocks unreachable."
    },

    conceptKey: "Catch order must always go from most specific (subclass) to most general (superclass)."
  },
  {
    id: 88,
    section: "Section B (2-Mark)",
    topic: "Exception Handling",
    question: "What is the output?",
    code: `try { 
    int x = Integer.parseInt("ABC"); 
} catch (NumberFormatException e) { 
    System.out.println("Invalid Number"); 
}`,
    options: [
      { key: "A", text: "ABC" },
      { key: "B", text: "0" },
      { key: "C", text: "Invalid Number" },
      { key: "D", text: "Compilation error" }
    ],
    correct: "C",
    justification: "Integer.parseInt(\"ABC\") fails because \"ABC\" cannot be parsed into a base-10 integer. It throws NumberFormatException, caught by the catch block to print 'Invalid Number'.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "Integer.parseInt(\"ABC\")", state: "Cannot parse string \"ABC\" as int", desc: "Throws NumberFormatException." },
        { step: 2, line: "catch (NumberFormatException e)", state: "Catches NumberFormatException", desc: "Handles the parsing exception." },
        { step: 3, line: "System.out.println(\"Invalid Number\");", state: "Prints: Invalid Number", desc: "Outputs 'Invalid Number'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. \"ABC\" cannot be parsed as an integer.",
          "B": "Incorrect. parseInt does not return 0 on invalid input; it throws an exception.",
          "C": "Correct! Integer.parseInt(\"ABC\") throws NumberFormatException, caught by the catch block to print 'Invalid Number'.",
          "D": "Incorrect. parseInt errors are handled at runtime."
    },

    conceptKey: "Integer.parseInt() throws NumberFormatException on non-numeric strings."
  },
  {
    id: 89,
    section: "Section B (2-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "What is the output?",
    code: `ArrayList<String> list = new ArrayList<>(); 
list.add("A"); 
list.add("B"); 
list.add(1, "C"); 
System.out.println(list);`,
    options: [
      { key: "A", text: "[A, B, C]" },
      { key: "B", text: "[C, A, B]" },
      { key: "C", text: "[A, C, B]" },
      { key: "D", text: "[A, B]" }
    ],
    correct: "C",
    justification: "list.add(1, \"C\") inserts \"C\" at index 1, shifting the existing element \"B\" from index 1 to index 2. The resulting list is [A, C, B].",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "list.add(\"A\"); list.add(\"B\");", state: "list = [\"A\" (idx 0), \"B\" (idx 1)]", desc: "Appends 'A' and 'B'." },
        { step: 2, line: "list.add(1, \"C\");", state: "list = [\"A\" (idx 0), \"C\" (idx 1), \"B\" (idx 2)]", desc: "Inserts 'C' at index 1, shifting 'B' right to index 2." },
        { step: 3, line: "System.out.println(list);", state: "Prints: [A, C, B]", desc: "Outputs '[A, C, B]'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. \"C\" was inserted at index 1, shifting \"B\" to index 2.",
          "B": "Incorrect. \"A\" remains at index 0.",
          "C": "Correct! list.add(1, \"C\") places \"C\" at index 1 and shifts \"B\" to index 2, resulting in [A, C, B].",
          "D": "Incorrect. \"C\" was added to the list."
    },

    conceptKey: "list.add(index, element) inserts element at index and shifts subsequent elements to the right."
  },
  {
    id: 90,
    section: "Section B (2-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "What is the output?",
    code: `ArrayList<Integer> list = new ArrayList<>(); 
list.add(10); 
list.add(20); 
list.add(30); 
System.out.println(list.get(list.size() - 1));`,
    options: [
      { key: "A", text: "10" },
      { key: "B", text: "20" },
      { key: "C", text: "30" },
      { key: "D", text: "2" }
    ],
    correct: "C",
    justification: "list.size() is 3. list.size() - 1 is index 2. The element at index 2 is 30.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "list.add(10); list.add(20); list.add(30);", state: "list = [10, 20, 30]", desc: "Indices: 0->10, 1->20, 2->30." },
        { step: 2, line: "list.size()", state: "3", desc: "Total 3 elements." },
        { step: 3, line: "list.size() - 1", state: "3 - 1 = 2", desc: "Computes last index (2)." },
        { step: 4, line: "list.get(2)", state: "30", desc: "Retrieves value at index 2." },
        { step: 5, line: "System.out.println(...)", state: "Prints: 30", desc: "Outputs 30." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 10 is at index 0.",
          "B": "Incorrect. 20 is at index 1.",
          "C": "Correct! list.size() is 3. list.get(3 - 1) = list.get(2), which retrieves the last element (30).",
          "D": "Incorrect. 2 is the index, not the element value (30)."
    },

    conceptKey: "'list.get(list.size() - 1)' is the standard idiom to retrieve the last element of an ArrayList."
  },
  {
    id: 91,
    section: "Section B (2-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "What is the output?",
    code: `ArrayList<String> list = new ArrayList<>(); 
list.add("Java"); 
list.add("Python"); 
list.clear(); 
System.out.println(list.size());`,
    options: [
      { key: "A", text: "0" },
      { key: "B", text: "1" },
      { key: "C", text: "2" },
      { key: "D", text: "Error" }
    ],
    correct: "A",
    justification: "clear() removes all elements from the ArrayList, making its size 0.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "add(\"Java\"), add(\"Python\")", state: "size = 2", desc: "List has 2 items." },
        { step: 2, line: "list.clear();", state: "list = [], size = 0", desc: "Empties the ArrayList." },
        { step: 3, line: "list.size()", state: "0", desc: "Returns 0." },
        { step: 4, line: "System.out.println(...)", state: "Prints: 0", desc: "Outputs 0." }
      ]
    },
    optionAnalysis: {
          "A": "Correct! clear() removes all elements, resetting list.size() to 0.",
          "B": "Incorrect. All elements are removed.",
          "C": "Incorrect. 2 was the size before clear().",
          "D": "Incorrect. clear() executes without error."
    },

    conceptKey: "clear() empties the collection and resets size to 0."
  },
  {
    id: 92,
    section: "Section B (2-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "What is the output?",
    code: `ArrayList<Integer> list = new ArrayList<>(); 
list.add(10); 
list.add(20); 
System.out.println(list.contains(30));`,
    options: [
      { key: "A", text: "10" },
      { key: "B", text: "20" },
      { key: "C", text: "true" },
      { key: "D", text: "false" }
    ],
    correct: "D",
    justification: "The list contains [10, 20]. The number 30 is not in the list, so contains(30) returns false.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "list = [10, 20]", state: "Contains 10 and 20 only", desc: "List has two numbers." },
        { step: 2, line: "list.contains(30)", state: "Evaluates to false", desc: "Checks if 30 is in list. 30 not found." },
        { step: 3, line: "System.out.println(...)", state: "Prints: false", desc: "Outputs false." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. contains() returns a boolean.",
          "B": "Incorrect. contains() returns a boolean.",
          "C": "Incorrect. 30 was not added to the list.",
          "D": "Correct! The list contains [10, 20]; 30 is not present, so contains(30) returns false."
    },

    conceptKey: "contains() returns boolean false when target element is absent."
  },
  {
    id: 93,
    section: "Section B (2-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "Which statement is correct about ArrayList?",
    code: null,
    options: [
      { key: "A", text: "It stores only primitive types" },
      { key: "B", text: "It maintains insertion order" },
      { key: "C", text: "It cannot contain duplicate elements" },
      { key: "D", text: "Its size is always fixed" }
    ],
    correct: "B",
    justification: "ArrayList maintains the insertion order of elements and allows duplicate entries. It only stores objects (wrappers for primitives) and grows dynamically.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "List characteristics", detail: "List implementations (ArrayList, LinkedList, Vector) preserve insertion order and allow duplicates." },
        { step: 2, title: "Dynamic resizing", detail: "Unlike arrays, ArrayList resizes automatically when elements are added." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. ArrayList stores objects (using wrappers for primitives), not raw primitives.",
          "B": "Correct! ArrayList maintains the insertion order of elements and allows duplicate entries.",
          "C": "Incorrect. ArrayList allows duplicate elements.",
          "D": "Incorrect. ArrayList is dynamic and resizes automatically."
    },

    conceptKey: "ArrayList preserves insertion order and allows duplicates."
  },
  {
    id: 94,
    section: "Section B (2-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "What is the output?",
    code: `ArrayList<String> list = new ArrayList<>(); 
list.add("A"); 
list.add("B"); 
list.add("A"); 
System.out.println(list.size());`,
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "3" },
      { key: "D", text: "Error" }
    ],
    correct: "C",
    justification: "ArrayList allows duplicate elements. All 3 add operations succeed, making size() equal to 3.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "list.add(\"A\");", state: "list: [\"A\"], size: 1", desc: "Adds first 'A'." },
        { step: 2, line: "list.add(\"B\");", state: "list: [\"A\", \"B\"], size: 2", desc: "Adds 'B'." },
        { step: 3, line: "list.add(\"A\");", state: "list: [\"A\", \"B\", \"A\"], size: 3", desc: "Adds duplicate 'A' successfully." },
        { step: 4, line: "System.out.println(list.size());", state: "Prints: 3", desc: "Outputs 3." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. 3 elements were added.",
          "B": "Incorrect. Duplicates are permitted in Lists.",
          "C": "Correct! ArrayList allows duplicate values (\"A\", \"B\", \"A\"), so size() is 3.",
          "D": "Incorrect. Adding duplicates is completely valid in Lists."
    },

    conceptKey: "ArrayList permits duplicate values (unlike Set)."
  },
  {
    id: 95,
    section: "Section B (2-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "Which statement correctly retrieves the second element?",
    code: `ArrayList<Integer> list = new ArrayList<>(); 
list.add(100); 
list.add(200); 
list.add(300);`,
    options: [
      { key: "A", text: "list.get(2)" },
      { key: "B", text: "list.get(1)" },
      { key: "C", text: "list[1]" },
      { key: "D", text: "list.element(2)" }
    ],
    correct: "B",
    justification: "ArrayList uses 0-based indexing: index 0 is 1st element (100), index 1 is 2nd element (200), and index 2 is 3rd element (300). So 'list.get(1)' retrieves the second element.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Indexing", detail: "1st element: index 0. 2nd element: index 1. 3rd element: index 2." },
        { step: 2, title: "Syntax note", detail: "Java ArrayList does not support array bracket notation `list[1]`; it requires the method `list.get(1)`." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. list.get(2) retrieves the 3rd element.",
          "B": "Correct! With 0-based indexing, the second element is at index 1: list.get(1).",
          "C": "Incorrect. Java Lists do not support bracket indexing (`list[1]`); you must use get().",
          "D": "Incorrect. 'element()' is not an ArrayList method."
    },

    conceptKey: "Use list.get(1) for the second element (0-based indexing)."
  },
  {
    id: 96,
    section: "Section B (2-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "What is the output?",
    code: `ArrayList<Integer> list = new ArrayList<>(); 
list.add(10); 
list.add(20); 
list.set(0, 50); 
System.out.println(list);`,
    options: [
      { key: "A", text: "[10, 20, 50]" },
      { key: "B", text: "[50, 20]" },
      { key: "C", text: "[10, 50]" },
      { key: "D", text: "[20, 50]" }
    ],
    correct: "B",
    justification: "set(index, element) replaces the existing element at index 0 (which was 10) with 50. The resulting list is [50, 20].",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "list.add(10); list.add(20);", state: "list: [10, 20]", desc: "Index 0=10, Index 1=20." },
        { step: 2, line: "list.set(0, 50);", state: "list: [50, 20]", desc: "Replaces index 0 value (10 -> 50)." },
        { step: 3, line: "System.out.println(list);", state: "Prints: [50, 20]", desc: "Outputs '[50, 20]'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. set() replaces an existing element; it does not insert a new one.",
          "B": "Correct! list.set(0, 50) replaces the element at index 0 (10) with 50, resulting in [50, 20].",
          "C": "Incorrect. Index 0 was replaced, not index 1.",
          "D": "Incorrect. 20 remains at index 1."
    },

    conceptKey: "set(index, element) updates/replaces element at specified index without changing size."
  },
  {
    id: 97,
    section: "Section B (2-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "Which statement removes all elements from an ArrayList?",
    code: null,
    options: [
      { key: "A", text: "remove()" },
      { key: "B", text: "delete()" },
      { key: "C", text: "clear()" },
      { key: "D", text: "empty()" }
    ],
    correct: "C",
    justification: "'clear()' removes all elements from the ArrayList.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "clear() method", detail: "Defined in java.util.Collection and List interface: `public void clear()` sets all internal array slots to null and size to 0." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. remove() removes a single element.",
          "B": "Incorrect. 'delete()' is not a List method.",
          "C": "Correct! 'clear()' removes all elements from the ArrayList.",
          "D": "Incorrect. 'empty()' is not an ArrayList method."
    },

    conceptKey: "clear() removes all elements in a Collection."
  },
  {
    id: 98,
    section: "Section B (2-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "What is the output?",
    code: `ArrayList<String> list = new ArrayList<>(); 
list.add("Java"); 
list.add("C++"); 
list.remove("Java"); 
System.out.println(list);`,
    options: [
      { key: "A", text: "[Java]" },
      { key: "B", text: "[C++]" },
      { key: "C", text: "[Java, C++]" },
      { key: "D", text: "[]" }
    ],
    correct: "B",
    justification: "remove(Object o) removes the first matching element (\"Java\") from the list. The list now contains only [\"C++\"].",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "add(\"Java\"), add(\"C++\")", state: "list = [\"Java\", \"C++\"]", desc: "Two items in list." },
        { step: 2, line: "list.remove(\"Java\");", state: "list = [\"C++\"]", desc: "Finds and removes \"Java\" object." },
        { step: 3, line: "System.out.println(list);", state: "Prints: [C++]", desc: "Outputs '[C++]'." }
      ]
    },
    optionAnalysis: {
          "A": "Incorrect. \"Java\" was removed from the list.",
          "B": "Correct! list.remove(\"Java\") removes \"Java\", leaving [C++].",
          "C": "Incorrect. \"Java\" was removed.",
          "D": "Incorrect. \"C++\" remains in the list."
    },

    conceptKey: "remove(Object) finds and removes the first matching element by value."
  },
  {
    id: 99,
    section: "Section B (2-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "What is the output?",
    code: `ArrayList<Integer> list = new ArrayList<>(); 
list.add(10); 
list.add(20); 
for (int x : list) {
    System.out.print(x + " ");
}`,
    options: [
      { key: "A", text: "10 20" },
      { key: "B", text: "20 10" },
      { key: "C", text: "0 1" },
      { key: "D", text: "Compilation error" }
    ],
    correct: "A",
    justification: "The enhanced for loop (for-each) iterates through the elements of the ArrayList in their insertion order (index 0 first, then index 1), outputting '10 20 '.",
    dryRun: {
      type: "trace",
      steps: [
        { step: 1, line: "list = [10, 20]", state: "Contains 10 at idx 0, 20 at idx 1", desc: "List populated." },
        { step: 2, line: "Iteration 1: x = 10", state: "Prints: 10 ", desc: "Fetches element 10 and prints with space." },
        { step: 3, line: "Iteration 2: x = 20", state: "Prints: 20 ", desc: "Fetches element 20 and prints with space." },
        { step: 4, line: "Total printed", state: "\"10 20 \"", desc: "Outputs '10 20 '." }
      ]
    },
    optionAnalysis: {
          "A": "Correct! The enhanced for loop traverses the list in insertion order, printing '10 20 '.",
          "B": "Incorrect. Insertion order is preserved (10 first, then 20).",
          "C": "Incorrect. The loop iterates values (10, 20), not indices (0, 1).",
          "D": "Incorrect. Enhanced for loops work natively on Iterable collections like ArrayList."
    },

    conceptKey: "Enhanced for-each loop iterates collections in natural insertion order."
  },
  {
    id: 100,
    section: "Section B (2-Mark)",
    topic: "Collections Framework (ArrayList)",
    question: "Which statement correctly creates an ArrayList that can store String objects?",
    code: null,
    options: [
      { key: "A", text: "ArrayList<String> list = new ArrayList<String>();" },
      { key: "B", text: "ArrayList<string> list = new ArrayList<>();" },
      { key: "C", text: "ArrayList<String> list = new ArrayList<int>();" },
      { key: "D", text: "ArrayList list<String> = new ArrayList<>();" }
    ],
    correct: "A",
    justification: "Java Generics require wrapper/reference types with correct casing ('String' with capital S). `ArrayList<String> list = new ArrayList<String>();` is the valid syntax.",
    dryRun: {
      type: "concept",
      steps: [
        { step: 1, title: "Generic syntax", detail: "'ArrayList<Type> name = new ArrayList<Type>();' (or diamond operator '<>' on the right side in Java 7+)." },
        { step: 2, title: "Case and Primitive check", detail: "Option B has lowercase 'string' (invalid), Option C has primitive 'int' (generics do not support primitives), Option D has misplaced generic argument." }
      ]
    },
    optionAnalysis: {
          "A": "Correct! `ArrayList<String> list = new ArrayList<String>();` is the standard generic syntax using wrapper type String.",
          "B": "Incorrect. 'string' in lowercase is not a valid Java type name.",
          "C": "Incorrect. Type arguments on both sides must match (String vs int mismatch, plus 'int' is a primitive).",
          "D": "Incorrect. Generic type arguments must follow the class name (`ArrayList<String>`), not the variable name."
    },

    conceptKey: "Generics use uppercase reference class names: ArrayList<String>."
  }
];
