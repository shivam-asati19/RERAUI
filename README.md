 ---
  Next Tier: Worth Studying for Specific Patterns
  Project: https://github.com/letta-ai/letta
  Stars: ~20K
  What to Learn: Three-tier memory model: Core (in-context) → Archival (vector DB) → Recall (history). Agents self-manage
    their own memory.
  ────────────────────────────────────────
  Project: https://github.com/zilliztech/GPTCache
  Stars: ~8K
  What to Learn: Semantic caching implementation. Plug between user and LLM for repeated/similar SQL patterns. LangChain
    integration.
  ────────────────────────────────────────
  Project: https://github.com/Dataherald/dataherald
  Stars: ~3.6K
  What to Learn: "Golden SQL" feedback loop — users mark correct SQL, system learns over time. Modular NL-to-SQL engine
    with evaluator.
  ────────────────────────────────────────
  Project: https://github.com/premAI-io/premsql
  Stars: Small
  What to Learn: Built-in query type classifier: query vs plot vs analysis — exactly your NEW_QUERY vs ACTION_ON_PREVIOUS
    routing.
  ────────────────────────────────────────
  Project: https://github.com/luuisotorres/LangGraph-Agent-Orchestrator
  Stars: Small
  What to Learn: Reference implementation of semantic routing + persistent memory on your exact stack (LangGraph).
  ────────────────────────────────────────
  Project: https://github.com/wassim249/fastapi-langgraph-agent-production-ready-template
  Stars: Small
  What to Learn: Production-ready template for FastAPI + LangGraph — routing, persistence, error handling patterns.
  ---
  How These Map to Your Architecture

  YOUR CURRENT SYSTEM          →    WHAT TO LEVERAGE FROM
  ─────────────────────────────────────────────────────────
  Intent Agent (LLM call)      →    Semantic Router (2ms embedding lookup)
                                     + Wren AI's follow-up detection

  Context Agent (SPARQL)       →    Wren AI's MDL semantic layer
                                     + Vanna's Context Enrichers

  HANA Agent (SQL gen)         →    Wren AI's SQL correction loop
                                     + DB-GPT's AWEL sub-agent routing
                                     + Dataherald's golden SQL feedback

  Answer Agent                 →    (keep as-is, straightforward)

  Chart Agent                  →    PremSQL's query/plot/analysis classifier
                                     + DB-GPT's GBI module

  Conversation Memory          →    Vanna 2.0's Conversation Storage
                                     + Letta's 3-tier memory model

  Caching                      →    GPTCache for semantic caching
                                     + (or HANA COSINE_SIMILARITY - no external dep)

  Dialogue Management          →    Rasa CALM's slot-filling pattern
                                     for "filter by X" type follow-ups

  ---
  My Recommendation

  Start by studying Wren AI and Semantic Router — these two together give you:

  1. Wren AI: The FollowUpSQLGeneration handler code shows exactly how to detect follow-ups, rewrite SQL, and manage
  conversation context in a FastAPI + LLM pipeline. Their architecture is the closest match to yours.
  2. Semantic Router: A concrete, production-ready library you can plug into your workflow.py as the router node. Zero LLM
   cost for routing, sub-millisecond latency.

  Want me to pull specific code patterns from any of these
 repos?


---                                                                                                                     
  Top 5 Projects to Study (Directly Applicable)                                                                           
                                                                                                                          
  1. Wren AI — Closest to Your Architecture                                                                               
                                                                                                                          
  - GitHub: https://github.com/Canner/WrenAI — ~15K stars                                                                 
  - Stack: Python (FastAPI) + Next.js — same as yours                                                                     
  - Why it matters: Has a dedicated FollowUpSQLGeneration handler that does exactly what you need — it separates initial  
  queries from follow-ups, modifies prior SQL instead of regenerating, and uses a semantic layer (MDL) analogous to your
  KG ontology.
  - What to study:
    - How their intent classification pipeline separates new queries from follow-ups
    - Their SQL correction loop (generate → validate → correct)
    - MDL (Model Definition Language) — their semantic layer approach to constrain SQL generation
  - Architecture flow: UI → GraphQL → Intent Classifier → RAG (Qdrant) → LLM → SQL Correction → Wren Engine → DB

  2. Vanna AI 2.0 — Conversation Storage Pattern

  - GitHub: https://github.com/vanna-ai/vanna — ~23K stars
  - Stack: Python, pluggable LLMs/vector stores
  - Why it matters: Vanna 2.0 (late 2025 rewrite) added per-user Conversation Storage and Context Enrichers — the exact
  pattern you need for maintaining context across turns.
  - What to study:
    - How they persist conversation history per user/session
    - Context Enricher pattern — adds RAG, memory, or documentation context per query
    - Pluggable architecture (swap LLMs, vector stores, delivery mechanisms)
    - Their training approach: DDL + documentation + example SQL pairs (similar to your ontology)

  3. DB-GPT — Sub-Agent Routing with AWEL

  - GitHub: https://github.com/eosphoros-ai/DB-GPT — ~17K stars
  - Stack: Python
  - Why it matters: Implements AWEL (Agentic Workflow Expression Language) — a composable workflow pipeline that routes to
   different sub-agents based on intent recognition. Multi-domain, multi-turn built in.
  - What to study:
    - AWEL workflow composition — how they define agent chains declaratively
    - Intent recognition → sub-agent dispatching (SQL agent vs chart agent vs analysis agent)
    - GBI (Generative Business Intelligence) module for report/chart generation
    - Multi-turn conversation with domain-aware context

  4. Semantic Router — Replace LLM Routing with Embeddings

  - GitHub: https://github.com/aurelio-labs/semantic-router — ~3.2K stars
  - Stack: Python
  - Why it matters: This is a drop-in replacement for your router node's LLM call. Instead of calling an LLM to classify
  queries (~500ms), it uses embedding similarity (~2ms). You define routes with example utterances and it routes by
  nearest-neighbor in vector space.
  - What to study:
  from semantic_router import Route, RouteLayer

  refinement = Route(
      name="refinement",
      utterances=[
          "filter that to Asia",
          "show only top 5",
          "sort by revenue descending",
          "what about Q3 instead",
          "exclude the outliers",
      ]
  )

  action = Route(
      name="action_on_previous",
      utterances=[
          "draw a chart of that",
          "visualize this data",
          "export to CSV",
          "summarize the results",
      ]
  )

  new_query = Route(
      name="new_query",
      utterances=[
          "what is our loan default rate",
          "show employee count by department",
          "how much did we spend on marketing",
      ]
  )

  router = RouteLayer(routes=[refinement, action, new_query])
  result = router("only show me the top 3")  # → "refinement" in ~2ms

  5. Rasa (CALM Architecture) — Dialogue Management for Banking

  - GitHub: https://github.com/RasaHQ/rasa — ~20.7K stars
  - Banking demo: https://github.com/RasaHQ/financial-demo
  - Stack: Python
  - Why it matters: Rasa's CALM (Conversational AI with Language Models) architecture is exactly the pattern for
  banking-grade chat — LLM handles understanding, but business logic execution is deterministic (not LLM-generated). Used
  by Deutsche Telekom, Adobe, and banks.
  - What to study:
    - Slot-filling pattern → maps directly to your "filter by X, group by Y" follow-ups
    - Story-based dialogue management → predefined conversation flows with branching
    - TED policy (Transformer Embedding Dialogue) → uses transformer to decide which prior turns to attend to
    - Financial demo → banking-specific patterns: checking spending, transfers, account management with context carryover

  ---
  Next Tier: Worth Studying for Specific Patterns
  Project: https://github.com/letta-ai/letta
  Stars: ~20K
  What to Learn: Three-tier memory model: Core (in-context) → Archival (vector DB) → Recall (history). Agents self-manage
    their own memory.
  ────────────────────────────────────────
  Project: https://github.com/zilliztech/GPTCache
  Stars: ~8K
  What to Learn: Semantic caching implementation. Plug between user and LLM for repeated/similar SQL patterns. LangChain
    integration.
  ────────────────────────────────────────
  Project: https://github.com/Dataherald/dataherald
  Stars: ~3.6K
  What to Learn: "Golden SQL" feedback loop — users mark correct SQL, system learns over time. Modular NL-to-SQL engine
    with evaluator.
  ────────────────────────────────────────
  Project: https://github.com/premAI-io/premsql
  Stars: Small
  What to Learn: Built-in query type classifier: query vs plot vs analysis — exactly your NEW_QUERY vs ACTION_ON_PREVIOUS
    routing.
  ────────────────────────────────────────
  Project: https://github.com/luuisotorres/LangGraph-Agent-Orchestrator
  Stars: Small
  What to Learn: Reference implementation of semantic routing + persistent memory on your exact stack (LangGraph).
  ────────────────────────────────────────
  Project: https://github.com/wassim249/fastapi-langgraph-agent-produ
