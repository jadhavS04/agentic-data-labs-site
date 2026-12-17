export const FORM="https://formspree.io/f/mrpqkwde", EMAIL="hello@agenticdatalabs.in";
export const SOCIAL=[["LinkedIn","#"],["X","#"],["YouTube","#"],["GitHub","#"],["Instagram","#"],["Hugging Face","#"]];
export const slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export const SOL=[
["Agentic AI","Agents that plan, use tools and complete multi-step business workflows.",["Task planning agents","Tool and API integration","Human approval steps"],["Python","LangGraph","LangChain","FastAPI"]],
["Multi-Agent Systems","Connected teams of specialist agents that coordinate complex work.",["Agent orchestration","Shared memory","Monitoring and evaluation"],["LangGraph","Python","Redis"]],
["Chatbots","Intelligent assistants grounded in your organisation's knowledge.",["Website assistants","Customer support automation","Knowledge-base search"],["Python","FastAPI","React","Vector DB"]],
["Voice AI","Conversational voice systems for customer interactions and operations.",["Call handling","Appointment workflows","Call summaries"],["Python","Speech AI"]],
["NLP","Extract meaning and structure from large volumes of business content.",["Document intelligence","Entity extraction","Summarisation"],["Python","Transformers","spaCy"]],
["Computer Vision","Visual intelligence for inspection, detection and operational awareness.",["Object detection","Quality inspection","Video analytics"],["OpenCV","YOLO","TensorFlow"]],
["Data Engineering","Reliable data foundations, pipelines and modern lakehouse architecture.",["ETL and ELT pipelines","Lakehouse design","Data quality"],["SQL","PySpark","Databricks"]],
["Data Analysis","Decision-ready reporting, dashboards and automated business insights.",["Automated analysis","Executive dashboards","Business reporting"],["SQL","Python","Power BI"]],
["Custom AI Solutions","From discovery to deployment, built around your specific challenge.",["Discovery and strategy","Rapid prototyping","Production rollout"],["Python","SQL","Cloud"]]];
export const PROD=[
["Apliora AI","AI career & job email workspace (apliora.agenticdatalabs.in): analyze job screenshots, score PDF resume fit, and draft human-approved Gmail outreach.",["Screenshot job extraction","PDF resume fit & skill gaps","Human-approved Gmail sending"],["FastAPI","React","Gemini","PostgreSQL"]],
["FreeEmployee","A specialist AI workforce platform where individuals can hire focused digital employees, assign tasks and receive useful deliverables.",["Individual specialist AI employees","Task-based workflows and progress","24-hour trial with limited credits"],["Next.js","Python","LangGraph","FastAPI"]],
["Voice Agent","Answers calls, books appointments and hands off to a person when needed.",["Natural voice","Calendar workflows","Call transcripts"],["Python","Speech AI"]],
["Data Analyst Agent","Turns structured data into analysis, charts and clear summaries.",["Data profiling","Visual analytics","Natural-language insights"],["Python","LangGraph"]],
["Website Manager","A knowledge assistant that helps visitors find answers and reach your team.",["FAQ answers","Lead capture","Knowledge search"],["FastAPI","React"]],
["Marketing Agent","Assists teams with campaign content and review-ready marketing workflows.",["Content drafts","Editorial workflows","Human approval"],["Python","LangChain"]]];
export const PRODUCT_URLS={"Apliora AI":"https://apliora.agenticdatalabs.in"};
export const TECH=["Python","SQL","PySpark","Databricks","LangGraph","LangChain","FastAPI","React","Next.js","TensorFlow","OpenCV","YOLO","PostgreSQL","Azure","Docker","Power BI"];
export const SECTIONS={
solutions:{title:"Capabilities",lead:"Applied AI and data capabilities designed around practical business outcomes.",items:SOL,label:"What we deliver"},
products:{title:"Products",lead:"Focused AI products designed to simplify everyday business operations.",items:PROD,label:"Product capabilities"}};
