from flask import Flask, request, jsonify
from bs4 import BeautifulSoup
import requests
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
def scrape_britannica(url):
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9'
    }
    
    try:
        if 'kids.britannica.com' not in url:
            return {'error': 'Only Britannica Kids URLs are allowed'}

        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.text, 'html.parser')

        for element in soup(['script', 'style', 'nav', 'footer', 'iframe', 'img', 'header']):
            element.decompose()

        article = soup.find('article') or soup.find('div', {'class': 'article-body'})
        
        if not article:
            return {'error': 'Article content not found'}
        content = []
        current_section = {'heading': 'Introduction', 'paragraphs': []}
        
        for element in article.find_all(['p', 'h2', 'h3']):
            if element.name in ['h2', 'h3']:
                if current_section['paragraphs']:
                    content.append(current_section)
                current_section = {
                    'heading': element.get_text().strip(),
                    'paragraphs': []
                }
            elif element.name == 'p':
                text = element.get_text().strip()
                if text:
                    current_section['paragraphs'].append(text)
        
        if current_section['paragraphs']:
            content.append(current_section)
        print(content)
        return content
        
    except Exception as e:
        return {'error': str(e)}

@app.route('/api/scrape', methods=['POST'])
def scrape_content():
    data = request.get_json()
    url = data.get('url')
    
    if not url:
        return jsonify({'error': 'URL is required'}), 400
    
    result = scrape_britannica(url)
    
    if isinstance(result, dict) and 'error' in result:
        return jsonify(result), 400
    
    return jsonify(result)

if __name__ == '__main__':
    app.run(port=5002, debug=True)