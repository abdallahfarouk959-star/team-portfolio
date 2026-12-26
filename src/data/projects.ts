export interface CaseStudy {
  title: string;
  problem: string;
  solution: string;
  impact: string;
  stack: {
    backend: string[];
    frontend: string[];
    mobile: string[];
    infra: string[];
  };
  image: string;
}

export const caseStudies: CaseStudy[] = [
  {
    title: "NexaStream: Optimizing Real-Time Data Throughput",
    problem: "The client faced 40% user churn due to legacy infrastructure latency and an unintuitive mobile UI.",
    solution: "We re-architected the backend into a microservices pattern and deployed a native Flutter application to unify the cross-platform experience.",
    impact: "99.9% uptime achieved and a 150% increase in user retention within the first quarter.",
    stack: {
      backend: ["Node.js", "Go", "PostgreSQL"],
      frontend: ["React", "TypeScript"],
      mobile: ["Flutter", "Dart"],
      infra: ["AWS", "Kubernetes", "Terraform"]
    },
    image: "https://picsum.photos/seed/tech1/800/600"
  },
  {
    title: "QuantumPay: Scaling Fintech Infrastructure",
    problem: "Transaction processing bottlenecks during peak hours led to significant revenue loss and customer frustration.",
    solution: "Implemented a distributed event-driven architecture using Kafka and optimized database indexing for high-concurrency writes.",
    impact: "Reduced processing latency by 85% and handled 10x peak load without performance degradation.",
    stack: {
      backend: ["Java", "Spring Boot", "Kafka"],
      frontend: ["Next.js", "Tailwind"],
      mobile: ["Swift", "Kotlin"],
      infra: ["GCP", "Docker", "Redis"]
    },
    image: "https://picsum.photos/seed/tech2/800/600"
  }
];
