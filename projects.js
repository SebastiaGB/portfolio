// ====================== projects.js ======================

// Array de proyectos
const projects = [
  { id: 1,
        title: "Organización de cuentas en AWS",
        description: "Arquitectura multi-cuenta para organizar entornos, permisos y controles de seguridad en AWS.",
        details: "Arquitectura multicuenta en AWS para optimizar la administración, los permisos, la seguridad y la gestión de costes.",
        image: "https://SebastiaGB.github.io/portfolio/imagenes/Organizacion_cuentas_AWS.jpg",
        technologies: ["AWS Organizations", "IAM", "IAM Identity Center"],
        tags: ["Formación", "Básicos"],
        plataforma: "AWS",
        github: "https://github.com/SebastiaGB/Organizacion_cuentas_AWS.git",
        demo: null
    },
  { id: 2,
        title: "Aplicación Web con Angular desplegada en AWS",
        description: "Aplicación Angular publicada como sitio estático en AWS con distribución global y HTTPS.",
        details: "Sitio web estático alojado en un bucket S3, distribuido globalmente con CloudFront y protegido mediante un certificado SSL usando el Certificate Manager.",
        image: "https://SebastiaGB.github.io/portfolio/imagenes/Web_desplegada_AWS.jpg",
        technologies: ["Route 53", "CloudFront", "Certificate Manager", "S3"],
        tags: ["Formación", "Básicos"],
        plataforma: "AWS",
        github: "https://github.com/SebastiaGB/Web_con_angular.git",
        demo: null
    },
  { id: 3,
        title: "Arquitectura ECS",
        description: "Enfocado en orquestación, escalabilidad y arquitectura de microservicios",
        details: "Despliegue escalable de servicios en contenedores con Amazon ECS dentro de una VPC. Un Application Load Balancer distribuye el tráfico y Amazon CloudWatch centraliza métricas y registros.",
        image: "https://SebastiaGB.github.io/portfolio/imagenes/Contenedores_AWS.jpg",
        technologies: ["Amazon ECS", "Amazon CloudWatch", "Amazon ECR", "Amazon VPC", "ALB", "NAT Gateway"],
        tags: ["Formación", "Básicos"],
        plataforma: "AWS",
        github: "https://github.com/SebastiaGB/Web_con_docker.git",
        demo: null
    },
    { id: 4,
        title: "Simple Network Monitoring en AWS",
        description: "Monitoreo de dominios con microservicios en contenedores y despliegue en Kubernetes (EKS)",
        details: "Sistema distribuido de monitorización de uptime con backend FastAPI y worker de pings, frontend Angular y persistencia en DynamoDB. Exposición de métricas con Prometheus y dashboards en Grafana. Arquitectura híbrida: stack de observabilidad local (Docker Compose) y servicios desplegados en AWS EKS con IRSA y pipeline CI/CD hacia Amazon ECR.",
        image: "https://SebastiaGB.github.io/portfolio/imagenes/Arquitectura_snpm.jpg",
        technologies: ["CloudFormation", "Docker", "Kubernetes", "EKS", "ECR", "DynamoDB", "Prometheus", "Alertmanager", "FastAPI", "Python"],
        tags: ["Formación", "Avanzados"],
        plataforma: "AWS",
        github: "https://github.com/SebastiaGB/Simple-Network-Ping-Monitring.git",
        demo: null
    },
    { id: 5,
        title: "IoT Sensor Gateway & Monitoring Platform",
        description: "Simulación de sensores IoT, procesamiento en tiempo real y monitorización con Grafana en AWS",
        details: "Plataforma distribuida para simular sensores de temperatura, humedad y consumo eléctrico. Incluye IoT Gateway en ECS Fargate, API Gateway + Lambdas para procesar datos y almacenarlos en RDS PostgreSQL, y Grafana para visualización y alertas. Infraestructura desplegada completamente con CloudFormation, usando VPC privadas, ECS, ECR, ALB, Secrets Manager e IAM con permisos mínimos.",
        image: "https://SebastiaGB.github.io/portfolio/imagenes/Iot_simulation.jpg",
        technologies: ["CloudFormation", "Docker", "ECS", "ECR", "API Gateway", "Lambda", "PostgreSQL", "Grafana", "Python", "Prometheus", "SNS"],
        tags: ["Formación", "Avanzados"],
        plataforma: "AWS",
        github: "https://github.com/SebastiaGB/Iot-Observability-Platform.git",
        demo: null
      }
];

// Exportar para uso en script.js (solo si es Node.js)
if (typeof module !== "undefined" && module.exports) {
  module.exports = { projects };
}
