export const FORM="https://formspree.io/f/YOUR_FORM_ID", EMAIL="hello@agenticdatalabs.in", SLACK="#";
export const SOCIAL=[["LinkedIn","#"],["X","#"],["YouTube","#"],["GitHub","#"],["Instagram","#"],["Hugging Face","#"]];
export const slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export const SOL=[
["Agentic AI","Agents that plan, use tools and finish multi-step work.",["Task planning agents","Tool and API integration","Human approval steps"],["Python","LangGraph","LangChain","FastAPI"]],
["Multi-Agent Systems","Teams of specialist agents that share tasks and check each other.",["Agent teams and routing","Shared memory","Monitoring and evaluation"],["LangGraph","Python","Redis"]],
["Chatbots","Support and FAQ bots trained on your own content.",["Website FAQ bots","WhatsApp bots","Knowledge-base search"],["Python","FastAPI","React","Vector DB"]],
["Voice AI","Phone and web voice agents that book, answer and route.",["Appointment booking","Call answering","Call summaries"],["Python","Speech-to-text","Text-to-speech"]],
["NLP","Search, classification and summaries for large text.",["Document classification","Entity extraction","Summarization"],["Python","Transformers","spaCy"]],
["Computer Vision","Detection and inspection from cameras, images and video.",["Object detection","Quality inspection","Video analytics"],["OpenCV","YOLO","TensorFlow"]],
["Data Engineering","Pipelines and lakehouses that keep data clean and current.",["ETL and ELT pipelines","Lakehouse design","Data quality checks"],["SQL","PySpark","Databricks"]],
["Data Analysis","Dashboards and automated analysis your team can read.",["Automated EDA","Dashboards","Written insights"],["SQL","Python","Power BI"]],
["Custom AI Solutions","Something else? We scope it with you.",["Discovery workshop","Prototype","Production rollout"],["Python","SQL","Cloud"]]];
export const PROD=[
["Voice Agent","Answers calls, books appointments, hands off to a person when needed.",["Natural voice","Calendar booking","Call transcripts"],["Python","Speech AI"]],
["Data Analyst Agent","Upload a CSV and get analysis, charts and a written summary.",["Automatic cleaning","Charts","Plain-language insights"],["Python","LangGraph"]],
["Website Manager","An agent that answers visitor questions and keeps site content current.",["FAQ answers","Lead capture","Content updates"],["FastAPI","React"]],
["Marketing Agent","Drafts and schedules social posts for your approval.",["Post drafts","Scheduling","Approval before publishing"],["Python","LangChain"]]];
export const COURSES=[
["Python for Data and AI","From zero to writing real scripts.",["Variables and control flow","Functions and files","Pandas basics","Mini project"],["Python"]],
["SQL","Query, join and analyse data with confidence.",["SELECT and filtering","Joins","Aggregation","Window functions"],["SQL"]],
["PySpark","Process large data sets on Databricks.",["DataFrames","Transformations","Joins at scale","Pipeline project"],["PySpark"]],
["Agentic AI","Build agents with tools, memory and LangGraph.",["LLM basics","Tools and function calling","LangGraph workflows","Deploy an agent"],["LangGraph"]],
["Data Analysis","Turn raw data into decisions.",["Cleaning","Exploration","Visualization","Reporting"],["SQL","Python"]]];
export const TECH=["Python","SQL","PySpark","Databricks","LangGraph","LangChain","FastAPI","React","Next.js","TensorFlow","OpenCV","YOLO","PostgreSQL","Azure","Docker","Power BI"];
export const TEAM=[["Your Name","Agentic AI Engineer","https://www.linkedin.com/in/your-profile"],["Teammate Name","Data Analyst","https://www.linkedin.com/in/your-profile"],["Teammate Name","Data Engineer","https://www.linkedin.com/in/your-profile"]];
export const SECTIONS={
 solutions:{title:"Solutions",lead:"Each area is available as a custom project or a ready product.",items:SOL,label:"Services"},
 products:{title:"Products",lead:"Ready-made agents. Request a demo on your data.",items:PROD,label:"Features"},
 courses:{title:"Courses",lead:"Taught by AI tutor agents. Join the waitlist on any course.",items:COURSES,label:"Syllabus"}};
