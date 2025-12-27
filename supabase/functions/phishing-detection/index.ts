import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface PhishingRequest {
  target: string;
  scan_type: 'url' | 'email';
  user_id?: string;
}

// Phishing detection algorithms
function analyzeURL(url: string): { score: number; findings: string[] } {
  const findings: string[] = [];
  let score = 0;

  try {
    const urlObj = new URL(url);
    
    // Check for IP address instead of domain
    if (/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(urlObj.hostname)) {
      score += 25;
      findings.push('Uses IP address instead of domain name (high risk)');
    }

    // Check for insecure HTTP
    if (urlObj.protocol === 'http:') {
      score += 20;
      findings.push('Uses insecure HTTP protocol (no encryption)');
    }

    // Check for excessive hyphens
    const hyphenCount = (urlObj.hostname.match(/-/g) || []).length;
    if (hyphenCount > 3) {
      score += 15;
      findings.push(`Excessive hyphens in domain (${hyphenCount} found)`);
    }

    // Check for suspicious TLDs
    const suspiciousTLDs = ['.tk', '.ml', '.ga', '.cf', '.gq', '.xyz', '.top'];
    if (suspiciousTLDs.some(tld => urlObj.hostname.endsWith(tld))) {
      score += 20;
      findings.push('Uses suspicious top-level domain');
    }

    // Check for @ symbol (credential phishing)
    if (url.includes('@')) {
      score += 30;
      findings.push('Contains @ symbol (credential phishing attempt)');
    }

    // Check for URL shorteners
    const shorteners = ['bit.ly', 'tinyurl.com', 'goo.gl', 't.co', 'ow.ly'];
    if (shorteners.some(s => urlObj.hostname.includes(s))) {
      score += 10;
      findings.push('Uses URL shortener (hides real destination)');
    }

    // Check for excessive subdomains
    const subdomainCount = urlObj.hostname.split('.').length - 2;
    if (subdomainCount > 2) {
      score += 15;
      findings.push(`Excessive subdomains (${subdomainCount} found)`);
    }

    // Check for suspicious keywords in URL
    const suspiciousKeywords = ['verify', 'account', 'secure', 'update', 'confirm', 'login', 'signin', 'banking'];
    const foundKeywords = suspiciousKeywords.filter(kw => url.toLowerCase().includes(kw));
    if (foundKeywords.length > 0) {
      score += foundKeywords.length * 5;
      findings.push(`Contains suspicious keywords: ${foundKeywords.join(', ')}`);
    }

    // Check for port numbers (unusual)
    if (urlObj.port && !['80', '443'].includes(urlObj.port)) {
      score += 10;
      findings.push(`Uses non-standard port: ${urlObj.port}`);
    }

  } catch (e) {
    score += 40;
    findings.push('Invalid or malformed URL structure');
  }

  return { score: Math.min(score, 100), findings };
}

function analyzeEmail(content: string): { score: number; findings: string[] } {
  const findings: string[] = [];
  let score = 0;

  const contentLower = content.toLowerCase();

  // Check for urgency keywords
  const urgencyKeywords = ['urgent', 'immediate', 'action required', 'suspended', 'expires', 'limited time'];
  const foundUrgency = urgencyKeywords.filter(kw => contentLower.includes(kw));
  if (foundUrgency.length > 0) {
    score += foundUrgency.length * 10;
    findings.push(`Urgency tactics detected: ${foundUrgency.join(', ')}`);
  }

  // Check for credential requests
  const credentialKeywords = ['password', 'username', 'credit card', 'ssn', 'social security', 'account number'];
  const foundCredentials = credentialKeywords.filter(kw => contentLower.includes(kw));
  if (foundCredentials.length > 0) {
    score += foundCredentials.length * 15;
    findings.push(`Requests sensitive information: ${foundCredentials.join(', ')}`);
  }

  // Check for suspicious links
  const urlMatches = content.match(/https?:\/\/[^\s]+/g) || [];
  if (urlMatches.length > 0) {
    urlMatches.forEach(url => {
      const urlAnalysis = analyzeURL(url);
      if (urlAnalysis.score > 30) {
        score += 20;
        findings.push(`Contains suspicious link: ${url.substring(0, 50)}...`);
      }
    });
  }

  // Check for generic greetings
  if (contentLower.includes('dear customer') || contentLower.includes('dear user') || contentLower.includes('dear member')) {
    score += 10;
    findings.push('Uses generic greeting (not personalized)');
  }

  // Check for spelling errors (simple check)
  const commonMisspellings = ['recieve', 'occured', 'seperate', 'definately', 'untill'];
  const foundMisspellings = commonMisspellings.filter(word => contentLower.includes(word));
  if (foundMisspellings.length > 0) {
    score += 15;
    findings.push('Contains spelling errors (unprofessional)');
  }

  // Check for threats
  const threatKeywords = ['account will be closed', 'legal action', 'suspended', 'blocked', 'terminated'];
  const foundThreats = threatKeywords.filter(kw => contentLower.includes(kw));
  if (foundThreats.length > 0) {
    score += foundThreats.length * 12;
    findings.push(`Contains threats: ${foundThreats.join(', ')}`);
  }

  return { score: Math.min(score, 100), findings };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { target, scan_type, user_id }: PhishingRequest = await req.json();

    if (!target || !scan_type) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Perform analysis
    const analysis = scan_type === 'url' ? analyzeURL(target) : analyzeEmail(target);
    const isPhishing = analysis.score > 60;

    // Store scan result
    const { data: scan, error: scanError } = await supabase
      .from('phishing_scans')
      .insert({
        user_id: user_id || null,
        scan_type,
        target,
        risk_score: analysis.score,
        is_phishing: isPhishing,
        details: {
          findings: analysis.findings,
          analysis: analysis.score > 80 ? 'Critical risk - likely phishing' :
                   analysis.score > 60 ? 'High risk - probable phishing' :
                   analysis.score > 30 ? 'Moderate risk - exercise caution' :
                   'Low risk - appears legitimate',
          recommendation: analysis.score > 60 ? 'Do not interact with this content. Report as phishing.' :
                         analysis.score > 30 ? 'Exercise caution. Verify sender authenticity.' :
                         'Appears safe, but always verify before sharing sensitive information.',
          timestamp: new Date().toISOString(),
        },
      })
      .select()
      .single();

    if (scanError) {
      throw scanError;
    }

    // Create threat record if phishing detected
    if (isPhishing && user_id) {
      await supabase.from('threats').insert({
        user_id,
        threat_type: `Phishing (${scan_type})`,
        severity: analysis.score > 80 ? 'critical' : 'high',
        status: 'active',
        source: target.substring(0, 100),
        description: `Phishing attempt detected with risk score ${analysis.score}/100`,
        detected_at: new Date().toISOString(),
      });
    }

    // Log activity
    if (user_id) {
      await supabase.from('activity_logs').insert({
        user_id,
        action: `Phishing scan completed`,
        category: 'scan',
        details: {
          scan_type,
          risk_score: analysis.score,
          is_phishing: isPhishing,
        },
      });
    }

    return new Response(
      JSON.stringify({ success: true, scan }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
