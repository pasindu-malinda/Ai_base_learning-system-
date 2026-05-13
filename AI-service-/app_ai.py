

























# from fastapi import FastAPI, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# from typing import List, Optional, Dict, Any, Tuple
# from contextlib import asynccontextmanager
# import pymongo
# import numpy as np
# from datetime import datetime, timedelta
# import os
# import json
# import re
# from functools import lru_cache
# from dotenv import load_dotenv

# # Load environment variables
# load_dotenv()

# # Import Groq
# try:
#     from groq import Groq
#     GROQ_AVAILABLE = True
#     print("✅ Groq SDK available")
# except ImportError:
#     GROQ_AVAILABLE = False
#     print("⚠️ Groq not installed. Install with: pip install groq")

# # Import Sentence Transformers
# try:
#     from sentence_transformers import SentenceTransformer, util
#     SBERT_AVAILABLE = True
#     print("✅ Sentence Transformers available")
# except ImportError:
#     SBERT_AVAILABLE = False
#     print("⚠️ Sentence Transformers not installed. Install with: pip install sentence-transformers")

# app = FastAPI(title="AI Course Recommendation Service with Real-World Understanding")

# # CORS for frontend
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:5173", "http://localhost:5000", "http://127.0.0.1:5173", "http://127.0.0.1:8000"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # MongoDB connection
# MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
# mongo_client = None
# db = None
# courses_collection = None
# students_collection = None

# try:
#     mongo_client = pymongo.MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
#     db = mongo_client["ailearn"]
#     courses_collection = db["courses"]
#     students_collection = db["students"]
#     mongo_client.admin.command('ping')
#     print("✅ MongoDB connected successfully")
# except Exception as e:
#     print(f"⚠️ MongoDB connection failed: {e}")
#     print("   Make sure MongoDB is running")

# # Initialize Groq client
# GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
# groq_client = None
# if GROQ_AVAILABLE and GROQ_API_KEY:
#     try:
#         groq_client = Groq(api_key=GROQ_API_KEY)
#         print("✅ Groq client initialized")
#     except Exception as e:
#         print(f"⚠️ Groq initialization failed: {e}")
# else:
#     if not GROQ_API_KEY:
#         print("⚠️ GROQ_API_KEY not set. Get free key from: https://console.groq.com")
#         print("   Then add to .env file: GROQ_API_KEY=your_key_here")

# # Cache for course embeddings and recommendations
# course_embeddings = []
# course_data = []
# embedding_model = None
# recommendation_cache = {}
# CACHE_DURATION = timedelta(minutes=30)

# class RecommendRequest(BaseModel):
#     query: str
#     student_id: Optional[str] = None
#     limit: int = 10
#     exclude_enrolled: bool = True

# class QueryUnderstanding:
#     """Advanced query understanding and expansion"""
    
#     @staticmethod
#     def expand_query(query: str) -> List[str]:
#         """Generate multiple query variations for better matching"""
#         expansions = [query]
#         query_lower = query.lower()
        
#         expansions_map = {
#             'learn': ['course', 'tutorial', 'class', 'training', 'study'],
#             'want': ['need', 'looking for', 'interested in', 'desire'],
#             'improve': ['advance', 'level up', 'enhance', 'better at', 'upgrade'],
#             'beginner': ['intro', 'fundamentals', 'basics', 'starting', '101', 'for beginners'],
#             'intermediate': ['medium', 'some knowledge', 'familiar', 'practical'],
#             'advanced': ['expert', 'professional', 'master', 'deep dive', 'pro'],
#             'web development': ['frontend', 'backend', 'full stack', 'website', 'web dev'],
#             'data science': ['analytics', 'machine learning', 'ai', 'statistics', 'big data'],
#             'design': ['graphic', 'ui/ux', 'visual', 'creative', 'art'],
#             'business': ['entrepreneurship', 'management', 'leadership', 'strategy', 'startup'],
#             'marketing': ['seo', 'social media', 'content', 'digital marketing', 'advertising'],
#             'programming': ['coding', 'software development', 'computer science', 'development'],
#             'music': ['singing', 'instrument', 'audio', 'production', 'composition'],
#             'photography': ['camera', 'editing', 'photos', 'lightroom', 'photoshop']
#         }
        
#         for keyword, replacements in expansions_map.items():
#             if keyword in query_lower:
#                 for replacement in replacements:
#                     expanded = query_lower.replace(keyword, replacement)
#                     if expanded not in expansions:
#                         expansions.append(expanded)
        
#         return expansions[:5]
    
#     @staticmethod
#     def detect_skill_level(query: str) -> Tuple[str, int]:
#         """Detect user's skill level from query with confidence score"""
#         query_lower = query.lower()
        
#         beginner_indicators = ['beginner', 'starting', 'new to', 'no experience', 'basics', 
#                                'introduction', 'from scratch', 'zero', 'absolute beginner']
#         intermediate_indicators = ['intermediate', 'some knowledge', 'familiar', 'improve', 
#                                    'better at', 'medium', 'moderate']
#         advanced_indicators = ['advanced', 'expert', 'master', 'deep', 'professional', 
#                               'career', 'senior', 'architecture']
        
#         for word in beginner_indicators:
#             if word in query_lower:
#                 return ('beginner', 90)
#         for word in intermediate_indicators:
#             if word in query_lower:
#                 return ('intermediate', 85)
#         for word in advanced_indicators:
#             if word in query_lower:
#                 return ('advanced', 90)
        
#         return ('not_specified', 0)
    
#     @staticmethod
#     def extract_learning_goals(query: str) -> dict:
#         """Extract specific learning goals from query"""
#         query_lower = query.lower()
#         goals = {
#             'career_change': any(phrase in query_lower for phrase in ['career change', 'new job', 'switch career', 'change career']),
#             'skill_upgrade': any(phrase in query_lower for phrase in ['improve', 'upgrade', 'level up', 'better at', 'advance']),
#             'hobby': any(phrase in query_lower for phrase in ['hobby', 'fun', 'personal', 'interest', 'passion']),
#             'academic': any(phrase in query_lower for phrase in ['university', 'college', 'degree', 'assignment', 'homework']),
#             'professional_cert': any(phrase in query_lower for phrase in ['certification', 'certificate', 'credential', 'badge']),
#             'job_preparation': any(phrase in query_lower for phrase in ['interview', 'job ready', 'portfolio', 'hire']),
#             'entrepreneurship': any(phrase in query_lower for phrase in ['startup', 'business', 'entrepreneur', 'founder'])
#         }
#         return goals
    
#     @staticmethod
#     def extract_key_concepts(query: str) -> List[str]:
#         """Extract key learning concepts from query"""
#         keywords = ['python', 'javascript', 'java', 'react', 'angular', 'vue', 'node', 
#                    'django', 'flask', 'spring', 'html', 'css', 'sql', 'mongodb',
#                    'aws', 'docker', 'kubernetes', 'tensorflow', 'pytorch', 'pandas',
#                    'photoshop', 'illustrator', 'figma', 'premiere', 'after effects']
        
#         query_lower = query.lower()
#         found = [kw for kw in keywords if kw in query_lower]
#         return found[:5]

# class CourseEnhancer:
#     """Enhanced course data with focus on what students will learn"""
    
#     @staticmethod
#     def extract_learning_outcomes(course):
#         """Extract and parse learning outcomes from whatStudentsAchieve field"""
#         what_learn = course.get('whatStudentsAchieve', '')
        
#         learning_points = []
        
#         if what_learn:
#             lines = re.split(r'\n|•|\*|(?=\d+\.)', what_learn)
#             for line in lines:
#                 cleaned = line.strip()
#                 if cleaned and len(cleaned) > 10:
#                     cleaned = re.sub(r'^\d+\.\s*', '', cleaned)
#                     if cleaned:
#                         learning_points.append(cleaned)
        
#         key_skills = CourseEnhancer.extract_key_skills(what_learn)
        
#         return {
#             'full_text': what_learn,
#             'points': learning_points[:5],
#             'key_skills': key_skills[:10]
#         }
    
#     @staticmethod
#     def extract_key_skills(text):
#         """Extract technical skills and keywords from learning outcomes"""
#         if not text:
#             return []
        
#         skill_keywords = {
#             'Programming Languages': ['python', 'javascript', 'java', 'typescript', 'c++', 'c#', 'go', 'rust', 'swift', 'kotlin', 'ruby', 'php'],
#             'Frameworks & Libraries': ['react', 'angular', 'vue', 'django', 'flask', 'spring', 'node.js', 'express', 'next.js', 'nuxt', 'svelte'],
#             'Frontend': ['html', 'css', 'tailwind', 'bootstrap', 'sass', 'webpack', 'vite', 'responsive design', 'ui/ux'],
#             'Backend': ['api', 'rest', 'graphql', 'microservices', 'serverless', 'websocket', 'backend', 'database'],
#             'Databases': ['sql', 'mongodb', 'postgresql', 'mysql', 'firebase', 'redis', 'elasticsearch'],
#             'Cloud & DevOps': ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'jenkins', 'git', 'github actions', 'ci/cd'],
#             'AI/ML': ['machine learning', 'deep learning', 'neural networks', 'tensorflow', 'pytorch', 'scikit-learn', 'nlp', 'computer vision', 'llm', 'openai', 'ai agents'],
#             'Data Science': ['pandas', 'numpy', 'data analysis', 'data visualization', 'matplotlib', 'seaborn', 'statistics'],
#             'Mobile': ['android', 'ios', 'flutter', 'react native', 'swiftui', 'kotlin'],
#             'Testing': ['unit testing', 'integration testing', 'jest', 'pytest', 'selenium', 'cypress'],
#             'Design': ['photoshop', 'illustrator', 'figma', 'sketch', 'adobe xd', 'canva', 'indesign'],
#             'Music': ['music theory', 'composition', 'production', 'mixing', 'mastering', 'ableton', 'logic pro'],
#             'Photography': ['lightroom', 'photoshop', 'composition', 'lighting', 'editing', 'raw processing']
#         }
        
#         text_lower = text.lower()
#         found_skills = []
        
#         for category, skills in skill_keywords.items():
#             for skill in skills:
#                 if skill.lower() in text_lower:
#                     found_skills.append(skill)
        
#         unique_skills = []
#         for skill in found_skills:
#             if skill not in unique_skills:
#                 unique_skills.append(skill)
        
#         return unique_skills

# def load_courses_with_embeddings():
#     """Load courses and create embeddings using Sentence Transformers"""
#     global course_embeddings, course_data, embedding_model
    
#     if courses_collection is None:
#         print("❌ No database connection. Cannot load courses.")
#         return False
    
#     try:
#         courses = list(courses_collection.find({
#             'isPublishedToStudents': True,
#             'status': 'published'
#         }))
        
#         print(f"📚 Loading {len(courses)} published courses...")
        
#         if len(courses) == 0:
#             print("⚠️ No published courses found")
#             return False
        
#         course_data = []
#         texts_for_embedding = []
        
#         for course in courses:
#             learning_outcomes = CourseEnhancer.extract_learning_outcomes(course)
            
#             enhanced_text = f"""
#             Course Title: {course.get('title', '')}
#             Category: {course.get('type', '')}
#             Description: {course.get('benefits', '')}
#             WHAT YOU WILL LEARN (Primary focus): 
#             {' '.join(learning_outcomes['points'])}
#             Key Skills Covered: {' '.join(learning_outcomes['key_skills'])}
#             """
            
#             texts_for_embedding.append(enhanced_text)
            
#             course_data.append({
#                 '_id': str(course['_id']),
#                 'title': course.get('title', ''),
#                 'type': course.get('type', ''),
#                 'benefits': course.get('benefits', ''),
#                 'whatStudentsAchieve': course.get('whatStudentsAchieve', ''),
#                 'learning_outcomes': learning_outcomes,
#                 'pricingType': course.get('pricingType', 'free'),
#                 'studentPrice': course.get('studentPrice', course.get('price', 0)),
#                 'coverPhoto': course.get('coverPhoto', ''),
#                 'rating': course.get('rating', 4.5),
#                 'instructorId': str(course.get('instructorId')) if course.get('instructorId') else None
#             })
        
#         if SBERT_AVAILABLE and embedding_model is None:
#             print("🔄 Loading Sentence Transformer model (all-MiniLM-L6-v2)...")
#             embedding_model = SentenceTransformer('all-MiniLM-L6-v2')
#             print("✅ Model loaded! (80MB model for semantic search)")
        
#         if SBERT_AVAILABLE and embedding_model and len(texts_for_embedding) > 0:
#             print("🔄 Creating course embeddings for semantic search...")
#             course_embeddings = embedding_model.encode(texts_for_embedding, convert_to_tensor=True)
#             print(f"✅ Created embeddings for {len(course_data)} courses")
        
#         print(f"✅ Loaded {len(course_data)} courses successfully")
#         return True
        
#     except Exception as e:
#         print(f"❌ Error loading courses: {e}")
#         return False

# def get_cached_recommendation(query: str, student_id: Optional[str] = None):
#     """Get cached recommendation if available and not expired"""
#     cache_key = f"{query}_{student_id}"
#     if cache_key in recommendation_cache:
#         cached_data, timestamp = recommendation_cache[cache_key]
#         if datetime.now() - timestamp < CACHE_DURATION:
#             print(f"   📦 Using cached recommendation for: {query}")
#             return cached_data
#         else:
#             del recommendation_cache[cache_key]
#     return None

# def set_cached_recommendation(query: str, student_id: Optional[str], data):
#     """Cache recommendation results"""
#     cache_key = f"{query}_{student_id}"
#     recommendation_cache[cache_key] = (data, datetime.now())
#     if len(recommendation_cache) > 100:
#         oldest_key = min(recommendation_cache.keys(), 
#                         key=lambda k: recommendation_cache[k][1])
#         del recommendation_cache[oldest_key]

# def groq_llm_search(query: str, limit: int = 10, exclude_ids: List[str] = None, student_context: dict = None):
#     """Use Groq's LLM for REAL-WORLD intelligent course matching with detailed reasoning for each course"""
    
#     if groq_client is None:
#         return None
    
#     if len(course_data) == 0:
#         return None
    
#     # Prepare course information
#     courses_info = []
#     for course in course_data:
#         if exclude_ids and course['_id'] in exclude_ids:
#             continue
        
#         courses_info.append({
#             'id': course['_id'],
#             'name': course['title'],
#             'category': course['type'],
#             'description': (course['benefits'][:300] + '...') if course['benefits'] and len(course['benefits']) > 300 else (course['benefits'] or ''),
#             'what_they_learn': (course['whatStudentsAchieve'][:500] + '...') if course['whatStudentsAchieve'] and len(course['whatStudentsAchieve']) > 500 else (course['whatStudentsAchieve'] or ''),
#             'learning_points': course['learning_outcomes']['points'][:3],
#             'skills': course['learning_outcomes']['key_skills'][:5],
#             'price_type': course.get('pricingType', 'free'),
#             'price': course.get('studentPrice', 0)
#         })
    
#     # Build student context string
#     student_context_str = ""
#     if student_context:
#         student_context_str = f"""
# ## STUDENT CONTEXT (Personalization):
# - Education Level: {student_context.get('education_level', 'Not specified')}
# - Field of Study: {student_context.get('major', 'Not specified')}
# - Interests: {student_context.get('interests', 'All')}
# - Bio: {student_context.get('bio', 'Not provided')}
# """
    
#     # ENHANCED PROMPT - Forces detailed reasoning for EVERY course (fixed JSON escaping)
#     prompt = f"""You are an expert course advisor. Analyze the user's query and provide DETAILED, SPECIFIC reasons for why EACH course is recommended.

# ## USER QUERY:
# "{query}"
# {student_context_str}
# ## AVAILABLE COURSES:
# {json.dumps(courses_info, indent=2)}

# ## CRITICAL INSTRUCTIONS:
# For EVERY course you recommend, you MUST provide:
# 1. A SPECIFIC connection between the user's query and the course content
# 2. WHAT specific skills or knowledge they will gain from THIS specific course
# 3. HOW this course helps achieve their goal (based on their query)

# ## EXAMPLE OF GOOD REASONING:
# - Bad: "Based on your search, this course is a great match" (TOO GENERIC)
# - Good: "Based on your interest in learning Python for data science, this course specifically teaches NumPy and Pandas libraries, plus includes hands-on projects analyzing real datasets - exactly what you need for a data science career!"

# ## RULES:
# 1. Each course's reason MUST be UNIQUE and SPECIFIC to that course
# 2. Reference SPECIFIC learning outcomes from the course
# 3. Connect back to the user's original query
# 4. Score courses 0-100 based on ACTUAL relevance
# 5. Only include courses with relevance_score > 0
# 6. Return ALL matching courses with detailed reasons

# ## OUTPUT FORMAT:
# Return a JSON array of ALL matching courses. Example format:
# [
#   {{
#     "course_id": "course_id_here",
#     "relevance_score": 85,
#     "reason": "Specific detailed explanation here",
#     "match_highlights": ["highlight1", "highlight2", "highlight3"],
#     "estimated_skill_level": "beginner",
#     "learning_path_suggestion": "Next course suggestion"
#   }}
# ]

# ## IMPORTANT:
# - Generate UNIQUE reasons for EACH course
# - Do NOT use generic phrases like "great match" or "perfect for you"
# - Be SPECIFIC about what makes each course special
# - If a course has low relevance, explain WHY it's still somewhat relevant
# - The reason should be 1-2 sentences long, informative and helpful

# Return ONLY valid JSON array. No other text."""

#     try:
#         models_to_try = [
#             "llama-3.3-70b-versatile",
#             "llama-3.1-8b-instant",
#             "gemma2-9b-it"
#         ]
        
#         response = None
#         used_model = None
        
#         for model in models_to_try:
#             try:
#                 response = groq_client.chat.completions.create(
#                     model=model,
#                     messages=[
#                         {"role": "system", "content": "You are a detailed course advisor. For every course recommendation, provide specific, unique reasons based on the course content. Never use generic phrases. Always reference specific course features and connect to the user's query. Return only valid JSON."},
#                         {"role": "user", "content": prompt}
#                     ],
#                     temperature=0.4,
#                     max_tokens=2000,
#                     top_p=0.9
#                 )
#                 used_model = model
#                 print(f"   Using Groq model: {model}")
#                 break
#             except Exception as model_error:
#                 print(f"   Model {model} failed: {model_error}")
#                 continue
        
#         if not response:
#             print("   No working Groq models available")
#             return None
        
#         result_text = response.choices[0].message.content
#         print(f"   Groq response received: {len(result_text)} chars")
        
#         # Extract JSON from response
#         json_match = re.search(r'\[.*\]', result_text, re.DOTALL)
#         if json_match:
#             recommendations = json.loads(json_match.group())
            
#             print("\n" + "=" * 80)
#             print("🎯 DETAILED AI RECOMMENDATIONS")
#             print("=" * 80)
            
#             enhanced_results = []
#             for i, rec in enumerate(recommendations, 1):
#                 course = next((c for c in course_data if c['_id'] == rec['course_id']), None)
#                 if course and rec.get('relevance_score', 0) > 0:
#                     score = rec.get('relevance_score', 0)
                    
#                     print(f"\n{i}. 📚 {course['title']}")
#                     print(f"   📂 Category: {course['type']}")
#                     print(f"   ⭐ Score: {score}%")
#                     print(f"   💡 REASON: {rec['reason']}")
#                     if rec.get('match_highlights'):
#                         print(f"   ✨ HIGHLIGHTS: {', '.join(rec['match_highlights'][:3])}")
#                     if rec.get('learning_path_suggestion'):
#                         print(f"   🗺️ NEXT STEP: {rec['learning_path_suggestion']}")
                    
#                     enhanced_results.append({
#                         'course_id': rec['course_id'],
#                         'title': course['title'],
#                         'type': course['type'],
#                         'score': score,
#                         'reason': rec['reason'],
#                         'match_type': f'groq-{used_model}',
#                         'match_highlights': rec.get('match_highlights', []),
#                         'estimated_skill_level': rec.get('estimated_skill_level', ''),
#                         'learning_path_suggestion': rec.get('learning_path_suggestion', ''),
#                         'learning_outcomes': course['learning_outcomes']['points'][:3],
#                         'key_skills': course['learning_outcomes']['key_skills'][:5]
#                     })
            
#             print("\n" + "=" * 80)
#             return enhanced_results
        
#         return None
        
#     except Exception as e:
#         print(f"❌ Groq LLM search error: {e}")
#         return None

# def semantic_search_with_sbert(query: str, limit: int = 10, exclude_ids: List[str] = None):
#     """Search using Sentence Transformers with enhanced reasoning"""
#     if not SBERT_AVAILABLE or embedding_model is None or len(course_embeddings) == 0:
#         return None
    
#     if len(course_data) == 0:
#         return None
    
#     try:
#         query_context = {
#             "song": "music audio composition singing instruments",
#             "music": "audio songs composition instruments singing",
#             "code": "programming coding software development",
#             "programming": "coding software development computer",
#             "draw": "design art visual creative illustration",
#             "design": "art visual creative drawing",
#             "sell": "business marketing sales commerce",
#             "business": "marketing sales management",
#             "photo": "photography camera images editing",
#             "language": "speaking conversation communication"
#         }
        
#         enhanced_query = query
#         query_lower = query.lower()
#         for key, context in query_context.items():
#             if key in query_lower:
#                 enhanced_query = f"{query} {context}"
#                 print(f"   Enhanced query with context: {key}")
#                 break
        
#         query_embedding = embedding_model.encode([enhanced_query], convert_to_tensor=True)
#         similarities = util.cos_sim(query_embedding, course_embeddings)[0]
#         top_indices = similarities.argsort(descending=True)
        
#         results = []
#         for idx in top_indices:
#             score = float(similarities[idx]) * 100
            
#             if score < 25:
#                 continue
            
#             if idx >= len(course_data):
#                 continue
                
#             course = course_data[idx]
            
#             if exclude_ids and course['_id'] in exclude_ids:
#                 continue
            
#             # Generate detailed reason based on course type and query
#             query_lower = query.lower()
#             course_type = course['type'].lower()
#             course_title = course['title']
#             learning_points = course['learning_outcomes']['points'][:2]
            
#             if "business" in query_lower and course_type == "business":
#                 reason = f"Based on your interest in business, {course_title} covers essential topics like {learning_points[0] if learning_points else 'business strategy'} - perfect for entrepreneurs and professionals!"
#             elif "business" in query_lower and course_type == "marketing":
#                 reason = f"Since you're interested in business, this {course_title} marketing course teaches {learning_points[0] if learning_points else 'digital marketing strategies'} that will help grow any business."
#             elif "programming" in query_lower and course_type == "programming":
#                 reason = f"Looking to learn programming? {course_title} teaches {learning_points[0] if learning_points else 'coding fundamentals'} with hands-on projects that build real-world skills."
#             elif "design" in query_lower and course_type == "design":
#                 reason = f"Based on your interest in design, {course_title} will teach you {learning_points[0] if learning_points else 'creative techniques'} using industry-standard tools."
#             elif "photography" in query_lower and course_type == "photography":
#                 reason = f"Want to master photography? {course_title} covers {learning_points[0] if learning_points else 'camera techniques, composition, and editing'} to help you take professional photos."
#             elif "music" in query_lower and course_type == "music":
#                 reason = f"Passionate about music? {course_title} teaches {learning_points[0] if learning_points else 'music theory and performance'} to develop your musical skills."
#             else:
#                 reason = f"Based on your interest in {query}, {course_title} covers {learning_points[0] if learning_points else 'valuable skills'} that will help you achieve your learning goals."
            
#             results.append({
#                 'course_id': course['_id'],
#                 'title': course['title'],
#                 'type': course['type'],
#                 'score': round(score, 1),
#                 'reason': reason,
#                 'match_type': 'semantic-embedding',
#                 'match_highlights': course['learning_outcomes']['points'][:3],
#                 'estimated_skill_level': 'beginner',
#                 'learning_path_suggestion': f'After completing {course["title"]}, explore advanced {course["type"]} courses to deepen your expertise.',
#                 'learning_outcomes': course['learning_outcomes']['points'][:3],
#                 'key_skills': course['learning_outcomes']['key_skills'][:5]
#             })
            
#             if len(results) >= limit:
#                 break
        
#         return results
        
#     except Exception as e:
#         print(f"❌ SBERT search error: {e}")
#         return None

# def hybrid_search(query: str, limit: int = 10, exclude_ids: List[str] = None, student_context: dict = None):
#     """Combine multiple search strategies - PRIORITIZE Groq for detailed reasoning"""
    
#     # First, try to get detailed recommendations from Groq
#     groq_results = groq_llm_search(query, limit, exclude_ids, student_context)
    
#     # If Groq returned results with detailed reasoning, use them directly
#     if groq_results and len(groq_results) > 0:
#         print(f"✅ Using {len(groq_results)} Groq results with detailed reasoning")
#         return groq_results
    
#     # If Groq fails, fall back to SBERT
#     print("⚠️ Groq not available, falling back to SBERT")
#     sbert_results = semantic_search_with_sbert(query, limit, exclude_ids)
    
#     if sbert_results:
#         return sbert_results[:limit]
    
#     # Ultimate fallback to keyword search
#     return keyword_boost_search(query, limit, exclude_ids)

# def keyword_boost_search(query: str, limit: int = 10, exclude_ids: List[str] = None):
#     """Fallback search with detailed keyword matching"""
#     if len(course_data) == 0:
#         return []
    
#     results = []
#     query_lower = query.lower()
    
#     # Category-specific detailed reasons
#     category_reasons = {
#         'business': "This course covers essential business concepts including strategy, operations, and management - perfect for entrepreneurs and professionals looking to advance their careers.",
#         'programming': "Learn programming fundamentals and practical coding skills that will help you build real-world applications and start your development career.",
#         'design': "Master creative design principles and industry-standard tools that will help you create stunning visual content for any medium.",
#         'photography': "Develop professional photography skills including camera techniques, composition, lighting, and post-processing editing.",
#         'marketing': "Learn digital marketing strategies including SEO, social media, content marketing, and analytics to grow any business.",
#         'music': "Understand music theory, composition, and performance techniques to express your creativity and develop musical skills.",
#         'language': "Build conversational skills, vocabulary, and grammar knowledge to communicate effectively in a new language."
#     }
    
#     for course in course_data:
#         if exclude_ids and course['_id'] in exclude_ids:
#             continue
        
#         score = 0
#         course_type_lower = course['type'].lower()
        
#         # Category match
#         if course_type_lower in query_lower:
#             score += 60
        
#         # Title match
#         if any(word in course['title'].lower() for word in query_lower.split() if len(word) > 3):
#             score += 30
        
#         # Learning outcomes match
#         what_learn = course['whatStudentsAchieve'].lower() if course['whatStudentsAchieve'] else ''
#         if what_learn:
#             for word in query_lower.split():
#                 if len(word) > 3 and word in what_learn:
#                     score += 20
#                     break
        
#         if score > 30:
#             # Get detailed reason based on category
#             base_reason = category_reasons.get(course_type_lower, f"Based on your interest in {query}, this {course['title']} course will help you develop valuable skills in {course['type']}.")
            
#             # Add specific learning outcome if available
#             learning_points = course['learning_outcomes']['points'][:2]
#             if learning_points:
#                 reason = f"{base_reason} You'll learn: {learning_points[0]}" + (f" and {learning_points[1]}" if len(learning_points) > 1 else "")
#             else:
#                 reason = base_reason
            
#             results.append({
#                 'course_id': course['_id'],
#                 'title': course['title'],
#                 'type': course['type'],
#                 'score': min(score, 100),
#                 'reason': reason,
#                 'match_type': 'keyword-boost',
#                 'match_highlights': course['learning_outcomes']['points'][:3],
#                 'estimated_skill_level': 'beginner',
#                 'learning_path_suggestion': f'After mastering {course["title"]}, explore advanced {course["type"]} courses to deepen your expertise.',
#                 'learning_outcomes': course['learning_outcomes']['points'][:3],
#                 'key_skills': course['learning_outcomes']['key_skills'][:5]
#             })
    
#     results.sort(key=lambda x: x['score'], reverse=True)
#     return results[:limit]

# @asynccontextmanager
# async def lifespan(app: FastAPI):
#     print("=" * 70)
#     print("🤖 AI COURSE RECOMMENDATION SERVICE")
#     print("=" * 70)
#     print(f"📍 Server: http://localhost:8000")
#     print(f"📊 Health: http://localhost:8000/health")
#     print(f"🔍 Search: POST http://localhost:8000/recommend")
#     print("-" * 70)
#     print(f"✅ Groq: {'AVAILABLE' if groq_client is not None else 'NOT AVAILABLE'}")
#     print(f"✅ Sentence Transformers: {'AVAILABLE' if SBERT_AVAILABLE else 'NOT AVAILABLE'}")
#     print("=" * 70)
    
#     load_courses_with_embeddings()
    
#     print(f"✅ Service ready! {len(course_data)} courses indexed")
#     print("=" * 70)
#     yield
#     print("Shutting down...")

# app = FastAPI(title="AI Course Recommendation Service", lifespan=lifespan)

# @app.get("/health")
# async def health_check():
#     return {
#         "status": "healthy" if len(course_data) > 0 else "degraded",
#         "courses_indexed": len(course_data),
#         "embeddings_ready": len(course_embeddings) > 0,
#         "groq_available": groq_client is not None,
#         "sbert_available": SBERT_AVAILABLE,
#         "cache_size": len(recommendation_cache),
#         "timestamp": datetime.now().isoformat()
#     }

# @app.get("/stats")
# async def get_stats():
#     return {
#         "total_courses": len(course_data),
#         "embeddings_count": len(course_embeddings),
#         "groq_available": groq_client is not None,
#         "cache_size": len(recommendation_cache),
#         "courses": [{
#             "id": c['_id'],
#             "title": c['title'],
#             "type": c['type'],
#             "learning_points": len(c['learning_outcomes']['points']),
#             "key_skills": c['learning_outcomes']['key_skills'][:5]
#         } for c in course_data]
#     }

# @app.post("/recommend")
# async def get_recommendations(request: RecommendRequest):
#     """Get AI-powered course recommendations with detailed reasoning for every course"""
    
#     print(f"\n{'=' * 70}")
#     print(f"🔍 NEW SEARCH REQUEST")
#     print(f"{'=' * 70}")
#     print(f"📝 User Query: '{request.query}'")
#     print(f"👤 Student ID: {request.student_id}")
#     print(f"📊 Limit: {request.limit}")
    
#     # Check cache
#     cached_result = get_cached_recommendation(request.query, request.student_id)
#     if cached_result:
#         return cached_result
    
#     # Get excluded enrolled courses
#     exclude_ids = []
#     student_context = {}
    
#     if request.student_id and request.exclude_enrolled and students_collection is not None:
#         try:
#             from bson import ObjectId
#             student = students_collection.find_one({"_id": ObjectId(request.student_id)})
#             if student:
#                 if student.get('enrolledCourses'):
#                     exclude_ids = [str(cid) for cid in student['enrolledCourses']]
#                     print(f"📚 Excluding {len(exclude_ids)} already enrolled courses")
                
#                 student_context = {
#                     'education_level': student.get('educationStatus', ''),
#                     'major': student.get('major', ''),
#                     'interests': student.get('interestedCourseType', 'All'),
#                     'bio': student.get('bio', '')
#                 }
#         except Exception as e:
#             print(f"⚠️ Could not fetch student context: {e}")
    
#     # Analyze query
#     skill_level, _ = QueryUnderstanding.detect_skill_level(request.query)
#     learning_goals = QueryUnderstanding.extract_learning_goals(request.query)
#     key_concepts = QueryUnderstanding.extract_key_concepts(request.query)
    
#     print(f"🎯 Detected skill level: {skill_level}")
#     if any(learning_goals.values()):
#         print(f"📋 Learning goals: {[k for k, v in learning_goals.items() if v]}")
#     if key_concepts:
#         print(f"🔑 Key concepts: {', '.join(key_concepts)}")
    
#     # Get recommendations
#     recommendations = hybrid_search(request.query, request.limit, exclude_ids, student_context)
    
#     if not recommendations:
#         print(f"\n❌ No recommendations found")
#         recommendations = []
    
#     source = "hybrid-ai" if any(r.get('match_type', '').startswith('groq') for r in recommendations) else "fallback"
    
#     print("\n" + "=" * 70)
#     print("📊 FINAL RECOMMENDATIONS SUMMARY")
#     print("=" * 70)
#     print(f"🔍 Query: {request.query}")
#     print(f"🎯 Skill Level: {skill_level}")
#     print(f"🤖 Source: {source}")
#     print(f"📚 Total: {len(recommendations)}")
    
#     # Build response
#     enhanced_recommendations = []
#     for i, rec in enumerate(recommendations, 1):
#         course = next((c for c in course_data if c['_id'] == rec['course_id']), None)
#         if course:
#             print(f"\n{i}. 🎯 {course['title']}")
#             print(f"   📂 Category: {course['type']}")
#             print(f"   ⭐ Score: {rec['score']:.1f}%")
#             print(f"   💡 {rec['reason']}")
            
#             enhanced_recommendations.append({
#                 'course': {
#                     '_id': course['_id'],
#                     'title': course['title'],
#                     'type': course['type'],
#                     'benefits': course['benefits'],
#                     'whatStudentsAchieve': course['whatStudentsAchieve'],
#                     'pricingType': course['pricingType'],
#                     'studentPrice': course['studentPrice'],
#                     'coverPhoto': course['coverPhoto'],
#                     'rating': course['rating'],
#                     'learning_outcomes': course['learning_outcomes']['points'][:3],
#                     'key_skills': course['learning_outcomes']['key_skills'][:5]
#                 },
#                 'score': rec['score'],
#                 'reason': rec['reason'],
#                 'match_type': rec.get('match_type', source),
#                 'match_highlights': rec.get('match_highlights', []),
#                 'estimated_skill_level': rec.get('estimated_skill_level', ''),
#                 'learning_path_suggestion': rec.get('learning_path_suggestion', '')
#             })
    
#     print("\n" + "=" * 70)
#     print("✅ Response sent to frontend")
#     print("=" * 70 + "\n")
    
#     response_data = {
#         "success": True,
#         "recommendations": enhanced_recommendations,
#         "query": request.query,
#         "total": len(enhanced_recommendations),
#         "source": source,
#         "skill_level_detected": skill_level,
#         "key_concepts": key_concepts,
#         "ai_engines": {
#             "groq": groq_client is not None,
#             "sbert": SBERT_AVAILABLE,
#             "hybrid": True
#         }
#     }
    
#     set_cached_recommendation(request.query, request.student_id, response_data)
    
#     return response_data

# @app.post("/retrain")
# async def retrain_models():
#     """Force retrain embeddings"""
#     global recommendation_cache
#     recommendation_cache.clear()
#     success = load_courses_with_embeddings()
#     return {
#         "success": success,
#         "message": "Models retrained and cache cleared successfully" if success else "Failed to retrain",
#         "courses_indexed": len(course_data),
#         "embeddings_created": len(course_embeddings)
#     }

# @app.delete("/cache")
# async def clear_cache():
#     """Clear recommendation cache"""
#     global recommendation_cache
#     cache_size = len(recommendation_cache)
#     recommendation_cache.clear()
#     return {
#         "success": True,
#         "message": f"Cache cleared. Removed {cache_size} cached items.",
#         "cache_size_before": cache_size
#     }

# if __name__ == "__main__":
#     import uvicorn
#     uvicorn.run(app, host="127.0.0.1", port=8000)





from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any, Tuple
from contextlib import asynccontextmanager
import pymongo
import numpy as np
from datetime import datetime, timedelta
import os
import json
import re
from functools import lru_cache
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Import Groq
try:
    from groq import Groq
    GROQ_AVAILABLE = True
    print("✅ Groq SDK available")
except ImportError:
    GROQ_AVAILABLE = False
    print("⚠️ Groq not installed. Install with: pip install groq")

# Import Sentence Transformers
try:
    from sentence_transformers import SentenceTransformer, util
    SBERT_AVAILABLE = True
    print("✅ Sentence Transformers available")
except ImportError:
    SBERT_AVAILABLE = False
    print("⚠️ Sentence Transformers not installed. Install with: pip install sentence-transformers")

app = FastAPI(title="AI Course Recommendation Service with Real-World Understanding")

# CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5000", "http://127.0.0.1:5173", "http://127.0.0.1:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
mongo_client = None
db = None
courses_collection = None
students_collection = None

try:
    mongo_client = pymongo.MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
    db = mongo_client["ailearn"]
    courses_collection = db["courses"]
    students_collection = db["students"]
    mongo_client.admin.command('ping')
    print("✅ MongoDB connected successfully")
except Exception as e:
    print(f"⚠️ MongoDB connection failed: {e}")
    print("   Make sure MongoDB is running")

# Initialize Groq client
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
groq_client = None
if GROQ_AVAILABLE and GROQ_API_KEY:
    try:
        groq_client = Groq(api_key=GROQ_API_KEY)
        print("✅ Groq client initialized")
    except Exception as e:
        print(f"⚠️ Groq initialization failed: {e}")
else:
    if not GROQ_API_KEY:
        print("⚠️ GROQ_API_KEY not set. Get free key from: https://console.groq.com")
        print("   Then add to .env file: GROQ_API_KEY=your_key_here")

# Cache for course embeddings and recommendations
course_embeddings = []
course_data = []
embedding_model = None
recommendation_cache = {}
CACHE_DURATION = timedelta(minutes=30)

# Auto-refresh tracking variables
_last_course_check_time = None
_last_course_count = 0
_course_hash = None

class RecommendRequest(BaseModel):
    query: str
    student_id: Optional[str] = None
    limit: int = 10
    exclude_enrolled: bool = True

class QueryUnderstanding:
    """Advanced query understanding and expansion"""
    
    @staticmethod
    def expand_query(query: str) -> List[str]:
        """Generate multiple query variations for better matching"""
        expansions = [query]
        query_lower = query.lower()
        
        expansions_map = {
            'learn': ['course', 'tutorial', 'class', 'training', 'study'],
            'want': ['need', 'looking for', 'interested in', 'desire'],
            'improve': ['advance', 'level up', 'enhance', 'better at', 'upgrade'],
            'beginner': ['intro', 'fundamentals', 'basics', 'starting', '101', 'for beginners'],
            'intermediate': ['medium', 'some knowledge', 'familiar', 'practical'],
            'advanced': ['expert', 'professional', 'master', 'deep dive', 'pro'],
            'web development': ['frontend', 'backend', 'full stack', 'website', 'web dev'],
            'data science': ['analytics', 'machine learning', 'ai', 'statistics', 'big data'],
            'design': ['graphic', 'ui/ux', 'visual', 'creative', 'art'],
            'business': ['entrepreneurship', 'management', 'leadership', 'strategy', 'startup'],
            'marketing': ['seo', 'social media', 'content', 'digital marketing', 'advertising'],
            'programming': ['coding', 'software development', 'computer science', 'development'],
            'music': ['singing', 'instrument', 'audio', 'production', 'composition'],
            'photography': ['camera', 'editing', 'photos', 'lightroom', 'photoshop']
        }
        
        for keyword, replacements in expansions_map.items():
            if keyword in query_lower:
                for replacement in replacements:
                    expanded = query_lower.replace(keyword, replacement)
                    if expanded not in expansions:
                        expansions.append(expanded)
        
        return expansions[:5]
    
    @staticmethod
    def detect_skill_level(query: str) -> Tuple[str, int]:
        """Detect user's skill level from query with confidence score"""
        query_lower = query.lower()
        
        beginner_indicators = ['beginner', 'starting', 'new to', 'no experience', 'basics', 
                               'introduction', 'from scratch', 'zero', 'absolute beginner']
        intermediate_indicators = ['intermediate', 'some knowledge', 'familiar', 'improve', 
                                   'better at', 'medium', 'moderate']
        advanced_indicators = ['advanced', 'expert', 'master', 'deep', 'professional', 
                              'career', 'senior', 'architecture']
        
        for word in beginner_indicators:
            if word in query_lower:
                return ('beginner', 90)
        for word in intermediate_indicators:
            if word in query_lower:
                return ('intermediate', 85)
        for word in advanced_indicators:
            if word in query_lower:
                return ('advanced', 90)
        
        return ('not_specified', 0)
    
    @staticmethod
    def extract_learning_goals(query: str) -> dict:
        """Extract specific learning goals from query"""
        query_lower = query.lower()
        goals = {
            'career_change': any(phrase in query_lower for phrase in ['career change', 'new job', 'switch career', 'change career']),
            'skill_upgrade': any(phrase in query_lower for phrase in ['improve', 'upgrade', 'level up', 'better at', 'advance']),
            'hobby': any(phrase in query_lower for phrase in ['hobby', 'fun', 'personal', 'interest', 'passion']),
            'academic': any(phrase in query_lower for phrase in ['university', 'college', 'degree', 'assignment', 'homework']),
            'professional_cert': any(phrase in query_lower for phrase in ['certification', 'certificate', 'credential', 'badge']),
            'job_preparation': any(phrase in query_lower for phrase in ['interview', 'job ready', 'portfolio', 'hire']),
            'entrepreneurship': any(phrase in query_lower for phrase in ['startup', 'business', 'entrepreneur', 'founder'])
        }
        return goals
    
    @staticmethod
    def extract_key_concepts(query: str) -> List[str]:
        """Extract key learning concepts from query"""
        keywords = ['python', 'javascript', 'java', 'react', 'angular', 'vue', 'node', 
                   'django', 'flask', 'spring', 'html', 'css', 'sql', 'mongodb',
                   'aws', 'docker', 'kubernetes', 'tensorflow', 'pytorch', 'pandas',
                   'photoshop', 'illustrator', 'figma', 'premiere', 'after effects']
        
        query_lower = query.lower()
        found = [kw for kw in keywords if kw in query_lower]
        return found[:5]

class CourseEnhancer:
    """Enhanced course data with focus on what students will learn"""
    
    @staticmethod
    def extract_learning_outcomes(course):
        """Extract and parse learning outcomes from whatStudentsAchieve field"""
        what_learn = course.get('whatStudentsAchieve', '')
        
        learning_points = []
        
        if what_learn:
            lines = re.split(r'\n|•|\*|(?=\d+\.)', what_learn)
            for line in lines:
                cleaned = line.strip()
                if cleaned and len(cleaned) > 10:
                    cleaned = re.sub(r'^\d+\.\s*', '', cleaned)
                    if cleaned:
                        learning_points.append(cleaned)
        
        key_skills = CourseEnhancer.extract_key_skills(what_learn)
        
        return {
            'full_text': what_learn,
            'points': learning_points[:5],
            'key_skills': key_skills[:10]
        }
    
    @staticmethod
    def extract_key_skills(text):
        """Extract technical skills and keywords from learning outcomes"""
        if not text:
            return []
        
        skill_keywords = {
            'Programming Languages': ['python', 'javascript', 'java', 'typescript', 'c++', 'c#', 'go', 'rust', 'swift', 'kotlin', 'ruby', 'php'],
            'Frameworks & Libraries': ['react', 'angular', 'vue', 'django', 'flask', 'spring', 'node.js', 'express', 'next.js', 'nuxt', 'svelte'],
            'Frontend': ['html', 'css', 'tailwind', 'bootstrap', 'sass', 'webpack', 'vite', 'responsive design', 'ui/ux'],
            'Backend': ['api', 'rest', 'graphql', 'microservices', 'serverless', 'websocket', 'backend', 'database'],
            'Databases': ['sql', 'mongodb', 'postgresql', 'mysql', 'firebase', 'redis', 'elasticsearch'],
            'Cloud & DevOps': ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'jenkins', 'git', 'github actions', 'ci/cd'],
            'AI/ML': ['machine learning', 'deep learning', 'neural networks', 'tensorflow', 'pytorch', 'scikit-learn', 'nlp', 'computer vision', 'llm', 'openai', 'ai agents'],
            'Data Science': ['pandas', 'numpy', 'data analysis', 'data visualization', 'matplotlib', 'seaborn', 'statistics'],
            'Mobile': ['android', 'ios', 'flutter', 'react native', 'swiftui', 'kotlin'],
            'Testing': ['unit testing', 'integration testing', 'jest', 'pytest', 'selenium', 'cypress'],
            'Design': ['photoshop', 'illustrator', 'figma', 'sketch', 'adobe xd', 'canva', 'indesign'],
            'Music': ['music theory', 'composition', 'production', 'mixing', 'mastering', 'ableton', 'logic pro'],
            'Photography': ['lightroom', 'photoshop', 'composition', 'lighting', 'editing', 'raw processing']
        }
        
        text_lower = text.lower()
        found_skills = []
        
        for category, skills in skill_keywords.items():
            for skill in skills:
                if skill.lower() in text_lower:
                    found_skills.append(skill)
        
        unique_skills = []
        for skill in found_skills:
            if skill not in unique_skills:
                unique_skills.append(skill)
        
        return unique_skills

def get_courses_hash():
    """Generate a hash of current course IDs to detect changes"""
    try:
        if courses_collection is None:
            return None
        
        courses = list(courses_collection.find({
            'isPublishedToStudents': True,
            'status': 'published'
        }, {'_id': 1}))
        
        # Create a hash from sorted course IDs
        course_ids = sorted([str(c['_id']) for c in courses])
        return hash(tuple(course_ids))
    except Exception as e:
        print(f"⚠️ Error generating course hash: {e}")
        return None

def check_and_refresh_if_needed(force_check=False):
    """Check if new courses added and refresh if needed"""
    global _last_course_check_time, _last_course_count, course_data, course_embeddings, _course_hash
    
    current_time = datetime.now()
    
    # Rate limit checks to avoid excessive DB queries (check every 60 seconds max)
    if not force_check and _last_course_check_time:
        seconds_since_check = (current_time - _last_course_check_time).seconds
        if seconds_since_check < 60:
            print(f"⏭️ Skipping course check - last check was {seconds_since_check}s ago")
            return False
    
    try:
        # Get current course count
        current_count = courses_collection.count_documents({
            'isPublishedToStudents': True,
            'status': 'published'
        })
        
        # Get current course hash
        current_hash = get_courses_hash()
        
        # Check if anything changed
        courses_changed = (current_count != _last_course_count) or (current_hash != _course_hash)
        
        if courses_changed and _last_course_count > 0:
            print(f"\n{'=' * 60}")
            print(f"🔄 NEW COURSES DETECTED! Refreshing AI model...")
            print(f"   Old count: {_last_course_count} → New count: {current_count}")
            print(f"   {'=' * 50}")
            
            # Clear cache
            global recommendation_cache
            recommendation_cache.clear()
            
            # Reload all courses and embeddings
            success = load_courses_with_embeddings()
            
            if success:
                _last_course_count = len(course_data)
                _course_hash = current_hash
                _last_course_check_time = current_time
                print(f"✅ AI model refreshed successfully! Now serving {len(course_data)} courses")
                return True
            else:
                print(f"❌ Failed to refresh courses")
                return False
        else:
            # Update check time even if no changes
            if _last_course_count == 0:
                # First time - initialize
                _last_course_count = current_count
                _course_hash = current_hash
                print(f"📚 Initialized course tracker: {current_count} courses")
            
            _last_course_check_time = current_time
            print(f"✅ No course changes detected ({current_count} courses)")
            return False
            
    except Exception as e:
        print(f"⚠️ Error checking for course changes: {e}")
        return False

def load_courses_with_embeddings():
    """Load courses and create embeddings using Sentence Transformers"""
    global course_embeddings, course_data, embedding_model
    
    if courses_collection is None:
        print("❌ No database connection. Cannot load courses.")
        return False
    
    try:
        courses = list(courses_collection.find({
            'isPublishedToStudents': True,
            'status': 'published'
        }))
        
        print(f"📚 Loading {len(courses)} published courses...")
        
        if len(courses) == 0:
            print("⚠️ No published courses found")
            return False
        
        course_data = []
        texts_for_embedding = []
        
        for course in courses:
            learning_outcomes = CourseEnhancer.extract_learning_outcomes(course)
            
            enhanced_text = f"""
            Course Title: {course.get('title', '')}
            Category: {course.get('type', '')}
            Description: {course.get('benefits', '')}
            WHAT YOU WILL LEARN (Primary focus): 
            {' '.join(learning_outcomes['points'])}
            Key Skills Covered: {' '.join(learning_outcomes['key_skills'])}
            """
            
            texts_for_embedding.append(enhanced_text)
            
            course_data.append({
                '_id': str(course['_id']),
                'title': course.get('title', ''),
                'type': course.get('type', ''),
                'benefits': course.get('benefits', ''),
                'whatStudentsAchieve': course.get('whatStudentsAchieve', ''),
                'learning_outcomes': learning_outcomes,
                'pricingType': course.get('pricingType', 'free'),
                'studentPrice': course.get('studentPrice', course.get('price', 0)),
                'coverPhoto': course.get('coverPhoto', ''),
                'rating': course.get('rating', 4.5),
                'instructorId': str(course.get('instructorId')) if course.get('instructorId') else None
            })
        
        if SBERT_AVAILABLE and embedding_model is None:
            print("🔄 Loading Sentence Transformer model (all-MiniLM-L6-v2)...")
            embedding_model = SentenceTransformer('all-MiniLM-L6-v2')
            print("✅ Model loaded! (80MB model for semantic search)")
        
        if SBERT_AVAILABLE and embedding_model and len(texts_for_embedding) > 0:
            print("🔄 Creating course embeddings for semantic search...")
            course_embeddings = embedding_model.encode(texts_for_embedding, convert_to_tensor=True)
            print(f"✅ Created embeddings for {len(course_data)} courses")
        
        print(f"✅ Loaded {len(course_data)} courses successfully")
        return True
        
    except Exception as e:
        print(f"❌ Error loading courses: {e}")
        return False

def get_cached_recommendation(query: str, student_id: Optional[str] = None):
    """Get cached recommendation if available and not expired"""
    cache_key = f"{query}_{student_id}"
    if cache_key in recommendation_cache:
        cached_data, timestamp = recommendation_cache[cache_key]
        if datetime.now() - timestamp < CACHE_DURATION:
            print(f"   📦 Using cached recommendation for: {query}")
            return cached_data
        else:
            del recommendation_cache[cache_key]
    return None

def set_cached_recommendation(query: str, student_id: Optional[str], data):
    """Cache recommendation results"""
    cache_key = f"{query}_{student_id}"
    recommendation_cache[cache_key] = (data, datetime.now())
    if len(recommendation_cache) > 100:
        oldest_key = min(recommendation_cache.keys(), 
                        key=lambda k: recommendation_cache[k][1])
        del recommendation_cache[oldest_key]

def groq_llm_search(query: str, limit: int = 10, exclude_ids: List[str] = None, student_context: dict = None):
    """Use Groq's LLM for REAL-WORLD intelligent course matching with detailed reasoning for each course"""
    
    if groq_client is None:
        return None
    
    if len(course_data) == 0:
        return None
    
    # Prepare course information
    courses_info = []
    for course in course_data:
        if exclude_ids and course['_id'] in exclude_ids:
            continue
        
        courses_info.append({
            'id': course['_id'],
            'name': course['title'],
            'category': course['type'],
            'description': (course['benefits'][:300] + '...') if course['benefits'] and len(course['benefits']) > 300 else (course['benefits'] or ''),
            'what_they_learn': (course['whatStudentsAchieve'][:500] + '...') if course['whatStudentsAchieve'] and len(course['whatStudentsAchieve']) > 500 else (course['whatStudentsAchieve'] or ''),
            'learning_points': course['learning_outcomes']['points'][:3],
            'skills': course['learning_outcomes']['key_skills'][:5],
            'price_type': course.get('pricingType', 'free'),
            'price': course.get('studentPrice', 0)
        })
    
    # Build student context string
    student_context_str = ""
    if student_context:
        student_context_str = f"""
## STUDENT CONTEXT (Personalization):
- Education Level: {student_context.get('education_level', 'Not specified')}
- Field of Study: {student_context.get('major', 'Not specified')}
- Interests: {student_context.get('interests', 'All')}
- Bio: {student_context.get('bio', 'Not provided')}
"""
    
    # ENHANCED PROMPT - Forces detailed reasoning for EVERY course (fixed JSON escaping)
    prompt = f"""You are an expert course advisor. Analyze the user's query and provide DETAILED, SPECIFIC reasons for why EACH course is recommended.

## USER QUERY:
"{query}"
{student_context_str}
## AVAILABLE COURSES:
{json.dumps(courses_info, indent=2)}

## CRITICAL INSTRUCTIONS:
For EVERY course you recommend, you MUST provide:
1. A SPECIFIC connection between the user's query and the course content
2. WHAT specific skills or knowledge they will gain from THIS specific course
3. HOW this course helps achieve their goal (based on their query)

## EXAMPLE OF GOOD REASONING:
- Bad: "Based on your search, this course is a great match" (TOO GENERIC)
- Good: "Based on your interest in learning Python for data science, this course specifically teaches NumPy and Pandas libraries, plus includes hands-on projects analyzing real datasets - exactly what you need for a data science career!"

## RULES:
1. Each course's reason MUST be UNIQUE and SPECIFIC to that course
2. Reference SPECIFIC learning outcomes from the course
3. Connect back to the user's original query
4. Score courses 0-100 based on ACTUAL relevance
5. Only include courses with relevance_score > 0
6. Return ALL matching courses with detailed reasons

## OUTPUT FORMAT:
Return a JSON array of ALL matching courses. Example format:
[
  {{
    "course_id": "course_id_here",
    "relevance_score": 85,
    "reason": "Specific detailed explanation here",
    "match_highlights": ["highlight1", "highlight2", "highlight3"],
    "estimated_skill_level": "beginner",
    "learning_path_suggestion": "Next course suggestion"
  }}
]

## IMPORTANT:
- Generate UNIQUE reasons for EACH course
- Do NOT use generic phrases like "great match" or "perfect for you"
- Be SPECIFIC about what makes each course special
- If a course has low relevance, explain WHY it's still somewhat relevant
- The reason should be 1-2 sentences long, informative and helpful

Return ONLY valid JSON array. No other text."""

    try:
        models_to_try = [
            "llama-3.3-70b-versatile",
            "llama-3.1-8b-instant",
            "gemma2-9b-it"
        ]
        
        response = None
        used_model = None
        
        for model in models_to_try:
            try:
                response = groq_client.chat.completions.create(
                    model=model,
                    messages=[
                        {"role": "system", "content": "You are a detailed course advisor. For every course recommendation, provide specific, unique reasons based on the course content. Never use generic phrases. Always reference specific course features and connect to the user's query. Return only valid JSON."},
                        {"role": "user", "content": prompt}
                    ],
                    temperature=0.4,
                    max_tokens=2000,
                    top_p=0.9
                )
                used_model = model
                print(f"   Using Groq model: {model}")
                break
            except Exception as model_error:
                print(f"   Model {model} failed: {model_error}")
                continue
        
        if not response:
            print("   No working Groq models available")
            return None
        
        result_text = response.choices[0].message.content
        print(f"   Groq response received: {len(result_text)} chars")
        
        # Extract JSON from response
        json_match = re.search(r'\[.*\]', result_text, re.DOTALL)
        if json_match:
            recommendations = json.loads(json_match.group())
            
            print("\n" + "=" * 80)
            print("🎯 DETAILED AI RECOMMENDATIONS")
            print("=" * 80)
            
            enhanced_results = []
            for i, rec in enumerate(recommendations, 1):
                course = next((c for c in course_data if c['_id'] == rec['course_id']), None)
                if course and rec.get('relevance_score', 0) > 0:
                    score = rec.get('relevance_score', 0)
                    
                    print(f"\n{i}. 📚 {course['title']}")
                    print(f"   📂 Category: {course['type']}")
                    print(f"   ⭐ Score: {score}%")
                    print(f"   💡 REASON: {rec['reason']}")
                    if rec.get('match_highlights'):
                        print(f"   ✨ HIGHLIGHTS: {', '.join(rec['match_highlights'][:3])}")
                    if rec.get('learning_path_suggestion'):
                        print(f"   🗺️ NEXT STEP: {rec['learning_path_suggestion']}")
                    
                    enhanced_results.append({
                        'course_id': rec['course_id'],
                        'title': course['title'],
                        'type': course['type'],
                        'score': score,
                        'reason': rec['reason'],
                        'match_type': f'groq-{used_model}',
                        'match_highlights': rec.get('match_highlights', []),
                        'estimated_skill_level': rec.get('estimated_skill_level', ''),
                        'learning_path_suggestion': rec.get('learning_path_suggestion', ''),
                        'learning_outcomes': course['learning_outcomes']['points'][:3],
                        'key_skills': course['learning_outcomes']['key_skills'][:5]
                    })
            
            print("\n" + "=" * 80)
            return enhanced_results
        
        return None
        
    except Exception as e:
        print(f"❌ Groq LLM search error: {e}")
        return None

def semantic_search_with_sbert(query: str, limit: int = 10, exclude_ids: List[str] = None):
    """Search using Sentence Transformers with enhanced reasoning"""
    if not SBERT_AVAILABLE or embedding_model is None or len(course_embeddings) == 0:
        return None
    
    if len(course_data) == 0:
        return None
    
    try:
        query_context = {
            "song": "music audio composition singing instruments",
            "music": "audio songs composition instruments singing",
            "code": "programming coding software development",
            "programming": "coding software development computer",
            "draw": "design art visual creative illustration",
            "design": "art visual creative drawing",
            "sell": "business marketing sales commerce",
            "business": "marketing sales management",
            "photo": "photography camera images editing",
            "language": "speaking conversation communication"
        }
        
        enhanced_query = query
        query_lower = query.lower()
        for key, context in query_context.items():
            if key in query_lower:
                enhanced_query = f"{query} {context}"
                print(f"   Enhanced query with context: {key}")
                break
        
        query_embedding = embedding_model.encode([enhanced_query], convert_to_tensor=True)
        similarities = util.cos_sim(query_embedding, course_embeddings)[0]
        top_indices = similarities.argsort(descending=True)
        
        results = []
        for idx in top_indices:
            score = float(similarities[idx]) * 100
            
            if score < 25:
                continue
            
            if idx >= len(course_data):
                continue
                
            course = course_data[idx]
            
            if exclude_ids and course['_id'] in exclude_ids:
                continue
            
            # Generate detailed reason based on course type and query
            query_lower = query.lower()
            course_type = course['type'].lower()
            course_title = course['title']
            learning_points = course['learning_outcomes']['points'][:2]
            
            if "business" in query_lower and course_type == "business":
                reason = f"Based on your interest in business, {course_title} covers essential topics like {learning_points[0] if learning_points else 'business strategy'} - perfect for entrepreneurs and professionals!"
            elif "business" in query_lower and course_type == "marketing":
                reason = f"Since you're interested in business, this {course_title} marketing course teaches {learning_points[0] if learning_points else 'digital marketing strategies'} that will help grow any business."
            elif "programming" in query_lower and course_type == "programming":
                reason = f"Looking to learn programming? {course_title} teaches {learning_points[0] if learning_points else 'coding fundamentals'} with hands-on projects that build real-world skills."
            elif "design" in query_lower and course_type == "design":
                reason = f"Based on your interest in design, {course_title} will teach you {learning_points[0] if learning_points else 'creative techniques'} using industry-standard tools."
            elif "photography" in query_lower and course_type == "photography":
                reason = f"Want to master photography? {course_title} covers {learning_points[0] if learning_points else 'camera techniques, composition, and editing'} to help you take professional photos."
            elif "music" in query_lower and course_type == "music":
                reason = f"Passionate about music? {course_title} teaches {learning_points[0] if learning_points else 'music theory and performance'} to develop your musical skills."
            else:
                reason = f"Based on your interest in {query}, {course_title} covers {learning_points[0] if learning_points else 'valuable skills'} that will help you achieve your learning goals."
            
            results.append({
                'course_id': course['_id'],
                'title': course['title'],
                'type': course['type'],
                'score': round(score, 1),
                'reason': reason,
                'match_type': 'semantic-embedding',
                'match_highlights': course['learning_outcomes']['points'][:3],
                'estimated_skill_level': 'beginner',
                'learning_path_suggestion': f'After completing {course["title"]}, explore advanced {course["type"]} courses to deepen your expertise.',
                'learning_outcomes': course['learning_outcomes']['points'][:3],
                'key_skills': course['learning_outcomes']['key_skills'][:5]
            })
            
            if len(results) >= limit:
                break
        
        return results
        
    except Exception as e:
        print(f"❌ SBERT search error: {e}")
        return None

def hybrid_search(query: str, limit: int = 10, exclude_ids: List[str] = None, student_context: dict = None):
    """Combine multiple search strategies - PRIORITIZE Groq for detailed reasoning"""
    
    # First, try to get detailed recommendations from Groq
    groq_results = groq_llm_search(query, limit, exclude_ids, student_context)
    
    # If Groq returned results with detailed reasoning, use them directly
    if groq_results and len(groq_results) > 0:
        print(f"✅ Using {len(groq_results)} Groq results with detailed reasoning")
        return groq_results
    
    # If Groq fails, fall back to SBERT
    print("⚠️ Groq not available, falling back to SBERT")
    sbert_results = semantic_search_with_sbert(query, limit, exclude_ids)
    
    if sbert_results:
        return sbert_results[:limit]
    
    # Ultimate fallback to keyword search
    return keyword_boost_search(query, limit, exclude_ids)

def keyword_boost_search(query: str, limit: int = 10, exclude_ids: List[str] = None):
    """Fallback search with detailed keyword matching"""
    if len(course_data) == 0:
        return []
    
    results = []
    query_lower = query.lower()
    
    # Category-specific detailed reasons
    category_reasons = {
        'business': "This course covers essential business concepts including strategy, operations, and management - perfect for entrepreneurs and professionals looking to advance their careers.",
        'programming': "Learn programming fundamentals and practical coding skills that will help you build real-world applications and start your development career.",
        'design': "Master creative design principles and industry-standard tools that will help you create stunning visual content for any medium.",
        'photography': "Develop professional photography skills including camera techniques, composition, lighting, and post-processing editing.",
        'marketing': "Learn digital marketing strategies including SEO, social media, content marketing, and analytics to grow any business.",
        'music': "Understand music theory, composition, and performance techniques to express your creativity and develop musical skills.",
        'language': "Build conversational skills, vocabulary, and grammar knowledge to communicate effectively in a new language."
    }
    
    for course in course_data:
        if exclude_ids and course['_id'] in exclude_ids:
            continue
        
        score = 0
        course_type_lower = course['type'].lower()
        
        # Category match
        if course_type_lower in query_lower:
            score += 60
        
        # Title match
        if any(word in course['title'].lower() for word in query_lower.split() if len(word) > 3):
            score += 30
        
        # Learning outcomes match
        what_learn = course['whatStudentsAchieve'].lower() if course['whatStudentsAchieve'] else ''
        if what_learn:
            for word in query_lower.split():
                if len(word) > 3 and word in what_learn:
                    score += 20
                    break
        
        if score > 30:
            # Get detailed reason based on category
            base_reason = category_reasons.get(course_type_lower, f"Based on your interest in {query}, this {course['title']} course will help you develop valuable skills in {course['type']}.")
            
            # Add specific learning outcome if available
            learning_points = course['learning_outcomes']['points'][:2]
            if learning_points:
                reason = f"{base_reason} You'll learn: {learning_points[0]}" + (f" and {learning_points[1]}" if len(learning_points) > 1 else "")
            else:
                reason = base_reason
            
            results.append({
                'course_id': course['_id'],
                'title': course['title'],
                'type': course['type'],
                'score': min(score, 100),
                'reason': reason,
                'match_type': 'keyword-boost',
                'match_highlights': course['learning_outcomes']['points'][:3],
                'estimated_skill_level': 'beginner',
                'learning_path_suggestion': f'After mastering {course["title"]}, explore advanced {course["type"]} courses to deepen your expertise.',
                'learning_outcomes': course['learning_outcomes']['points'][:3],
                'key_skills': course['learning_outcomes']['key_skills'][:5]
            })
    
    results.sort(key=lambda x: x['score'], reverse=True)
    return results[:limit]

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("=" * 70)
    print("🤖 AI COURSE RECOMMENDATION SERVICE")
    print("=" * 70)
    print(f"📍 Server: http://localhost:8000")
    print(f"📊 Health: http://localhost:8000/health")
    print(f"🔍 Search: POST http://localhost:8000/recommend")
    print("-" * 70)
    print(f"✅ Groq: {'AVAILABLE' if groq_client is not None else 'NOT AVAILABLE'}")
    print(f"✅ Sentence Transformers: {'AVAILABLE' if SBERT_AVAILABLE else 'NOT AVAILABLE'}")
    print("=" * 70)
    
    load_courses_with_embeddings()
    
    print(f"✅ Service ready! {len(course_data)} courses indexed")
    print("=" * 70)
    yield
    print("Shutting down...")

app = FastAPI(title="AI Course Recommendation Service", lifespan=lifespan)

@app.get("/health")
async def health_check():
    return {
        "status": "healthy" if len(course_data) > 0 else "degraded",
        "courses_indexed": len(course_data),
        "embeddings_ready": len(course_embeddings) > 0,
        "groq_available": groq_client is not None,
        "sbert_available": SBERT_AVAILABLE,
        "cache_size": len(recommendation_cache),
        "timestamp": datetime.now().isoformat()
    }

@app.get("/stats")
async def get_stats():
    return {
        "total_courses": len(course_data),
        "embeddings_count": len(course_embeddings),
        "groq_available": groq_client is not None,
        "cache_size": len(recommendation_cache),
        "courses": [{
            "id": c['_id'],
            "title": c['title'],
            "type": c['type'],
            "learning_points": len(c['learning_outcomes']['points']),
            "key_skills": c['learning_outcomes']['key_skills'][:5]
        } for c in course_data]
    }

@app.post("/recommend")
async def get_recommendations(request: RecommendRequest):
    """Get AI-powered course recommendations with detailed reasoning for every course"""
    
    print(f"\n{'=' * 70}")
    print(f"🔍 NEW SEARCH REQUEST")
    print(f"{'=' * 70}")
    print(f"📝 User Query: '{request.query}'")
    print(f"👤 Student ID: {request.student_id}")
    print(f"📊 Limit: {request.limit}")
    
    # 🔥 AUTO-REFRESH: Check for new courses before processing
    check_and_refresh_if_needed()
    
    # Check cache
    cached_result = get_cached_recommendation(request.query, request.student_id)
    if cached_result:
        return cached_result
    
    # Get excluded enrolled courses
    exclude_ids = []
    student_context = {}
    
    if request.student_id and request.exclude_enrolled and students_collection is not None:
        try:
            from bson import ObjectId
            student = students_collection.find_one({"_id": ObjectId(request.student_id)})
            if student:
                if student.get('enrolledCourses'):
                    exclude_ids = [str(cid) for cid in student['enrolledCourses']]
                    print(f"📚 Excluding {len(exclude_ids)} already enrolled courses")
                
                student_context = {
                    'education_level': student.get('educationStatus', ''),
                    'major': student.get('major', ''),
                    'interests': student.get('interestedCourseType', 'All'),
                    'bio': student.get('bio', '')
                }
        except Exception as e:
            print(f"⚠️ Could not fetch student context: {e}")
    
    # Analyze query
    skill_level, _ = QueryUnderstanding.detect_skill_level(request.query)
    learning_goals = QueryUnderstanding.extract_learning_goals(request.query)
    key_concepts = QueryUnderstanding.extract_key_concepts(request.query)
    
    print(f"🎯 Detected skill level: {skill_level}")
    if any(learning_goals.values()):
        print(f"📋 Learning goals: {[k for k, v in learning_goals.items() if v]}")
    if key_concepts:
        print(f"🔑 Key concepts: {', '.join(key_concepts)}")
    
    # Get recommendations
    recommendations = hybrid_search(request.query, request.limit, exclude_ids, student_context)
    
    if not recommendations:
        print(f"\n❌ No recommendations found")
        recommendations = []
    
    source = "hybrid-ai" if any(r.get('match_type', '').startswith('groq') for r in recommendations) else "fallback"
    
    print("\n" + "=" * 70)
    print("📊 FINAL RECOMMENDATIONS SUMMARY")
    print("=" * 70)
    print(f"🔍 Query: {request.query}")
    print(f"🎯 Skill Level: {skill_level}")
    print(f"🤖 Source: {source}")
    print(f"📚 Total: {len(recommendations)}")
    
    # Build response
    enhanced_recommendations = []
    for i, rec in enumerate(recommendations, 1):
        course = next((c for c in course_data if c['_id'] == rec['course_id']), None)
        if course:
            print(f"\n{i}. 🎯 {course['title']}")
            print(f"   📂 Category: {course['type']}")
            print(f"   ⭐ Score: {rec['score']:.1f}%")
            print(f"   💡 {rec['reason']}")
            
            enhanced_recommendations.append({
                'course': {
                    '_id': course['_id'],
                    'title': course['title'],
                    'type': course['type'],
                    'benefits': course['benefits'],
                    'whatStudentsAchieve': course['whatStudentsAchieve'],
                    'pricingType': course['pricingType'],
                    'studentPrice': course['studentPrice'],
                    'coverPhoto': course['coverPhoto'],
                    'rating': course['rating'],
                    'learning_outcomes': course['learning_outcomes']['points'][:3],
                    'key_skills': course['learning_outcomes']['key_skills'][:5]
                },
                'score': rec['score'],
                'reason': rec['reason'],
                'match_type': rec.get('match_type', source),
                'match_highlights': rec.get('match_highlights', []),
                'estimated_skill_level': rec.get('estimated_skill_level', ''),
                'learning_path_suggestion': rec.get('learning_path_suggestion', '')
            })
    
    print("\n" + "=" * 70)
    print("✅ Response sent to frontend")
    print("=" * 70 + "\n")
    
    response_data = {
        "success": True,
        "recommendations": enhanced_recommendations,
        "query": request.query,
        "total": len(enhanced_recommendations),
        "source": source,
        "skill_level_detected": skill_level,
        "key_concepts": key_concepts,
        "ai_engines": {
            "groq": groq_client is not None,
            "sbert": SBERT_AVAILABLE,
            "hybrid": True
        }
    }
    
    set_cached_recommendation(request.query, request.student_id, response_data)
    
    return response_data

@app.post("/retrain")
async def retrain_models():
    """Force retrain embeddings"""
    global recommendation_cache
    recommendation_cache.clear()
    success = load_courses_with_embeddings()
    return {
        "success": success,
        "message": "Models retrained and cache cleared successfully" if success else "Failed to retrain",
        "courses_indexed": len(course_data),
        "embeddings_created": len(course_embeddings)
    }

@app.delete("/cache")
async def clear_cache():
    """Clear recommendation cache"""
    global recommendation_cache
    cache_size = len(recommendation_cache)
    recommendation_cache.clear()
    return {
        "success": True,
        "message": f"Cache cleared. Removed {cache_size} cached items.",
        "cache_size_before": cache_size
    }

@app.post("/force-refresh")
async def force_refresh():
    """Force refresh course data - can be called when courses are added/modified"""
    global _last_course_count, _course_hash, recommendation_cache
    
    print(f"\n{'=' * 60}")
    print(f"🔄 FORCE REFRESH TRIGGERED")
    print(f"{'=' * 60}")
    
    # Reset counters to force refresh
    _last_course_count = 0
    _course_hash = None
    recommendation_cache.clear()
    
    success = load_courses_with_embeddings()
    
    if success:
        _last_course_count = len(course_data)
        _course_hash = get_courses_hash()
        
        return {
            "success": True,
            "message": "AI service force refreshed",
            "courses_loaded": len(course_data)
        }
    else:
        return {
            "success": False,
            "message": "Failed to refresh"
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)

































