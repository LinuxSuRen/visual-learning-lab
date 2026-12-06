package main

import (
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	dist := os.Getenv("STATIC_DIR")
	if dist == "" {
		// default to ../frontend/dist relative to binary or ./frontend/dist
		candidates := []string{
			"./frontend/dist",
			"../frontend/dist",
			filepath.Join(filepath.Dir(os.Args[0]), "../frontend/dist"),
		}
		for _, c := range candidates {
			if info, err := os.Stat(c); err == nil && info.IsDir() {
				dist = c
				break
			}
		}
	}

	mux := http.NewServeMux()
	mux.HandleFunc("/api/health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.Write([]byte(`{"status":"ok"}`))
	})

	// Placeholder for future LLM-powered explanation endpoint
	mux.HandleFunc("/api/explain", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Write([]byte(`{"message":"大模型解题功能即将推出。当前版本请使用内置的交互式可视化。"}`))
	})

	if dist != "" {
		fs := http.FileServer(http.Dir(dist))
		mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
			// serve static file if exists, otherwise index.html for SPA
			path := filepath.Join(dist, filepath.Clean(r.URL.Path))
			if info, err := os.Stat(path); err == nil && !info.IsDir() {
				fs.ServeHTTP(w, r)
				return
			}
			// also try with exact path for assets
			if strings.HasPrefix(r.URL.Path, "/assets/") {
				fs.ServeHTTP(w, r)
				return
			}
			http.ServeFile(w, r, filepath.Join(dist, "index.html"))
		})
		log.Printf("Serving static files from %s", dist)
	} else {
		mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Content-Type", "text/plain; charset=utf-8")
			w.Write([]byte("Visual Learning Lab API server. Frontend not built. Run frontend dev server or build frontend."))
		})
		log.Printf("No static dir found, API only mode")
	}

	addr := ":" + port
	log.Printf("Visual Learning Lab listening on http://localhost%s", addr)
	if err := http.ListenAndServe(addr, mux); err != nil {
		log.Fatal(err)
	}
}
