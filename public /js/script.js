const username = 'NazarNagi';

async function getProfileOverview() {
    try {
        // Fetch all needed data in parallel
        const userUrl = `https://api.github.com/users/${username}`;
        const reposUrl = `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`;
        const readmeUrl = `https://api.github.com/repos/${username}/${username}/readme`;
        
        const [userResponse, reposResponse, readmeResponse] = await Promise.all([
            fetch(userUrl),
            fetch(reposUrl),
            fetch(readmeUrl, { headers: { 'Accept': 'application/vnd.github.v3.html' } })
        ]);

        if (!userResponse.ok) throw new Error('Could not fetch GitHub profile');

        const userData = await userResponse.json();
        const reposData = await reposResponse.json();
        
        // Build comprehensive HTML
        let html = `
            <div style="max-width: 1200px; margin: 0 auto; padding: 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;">
                <!-- Profile Header -->
                <div style="display: flex; gap: 30px; margin-bottom: 30px; flex-wrap: wrap;">
                    <div>
                        <img src="${userData.avatar_url}" alt="${userData.name}" 
                             style="width: 260px; height: 260px; border-radius: 50%; border: 1px solid #d1d5da;">
                    </div>
                    <div style="flex: 1; min-width: 300px;">
                        <h1 style="font-size: 32px; margin: 0 0 10px 0;">${userData.name || userData.login}</h1>
                        <h2 style="font-size: 20px; font-weight: 300; color: #666; margin: 0 0 15px 0;">${userData.login}</h2>
                        <p style="font-size: 16px; margin-bottom: 15px;">${userData.bio || ''}</p>
                        
                        <div style="display: flex; gap: 15px; margin-bottom: 15px; flex-wrap: wrap;">
                            <span style="font-size: 14px;">👥 <strong>${userData.followers}</strong> followers · <strong>${userData.following}</strong> following</span>
                        </div>
                        
                        ${userData.company ? `<p style="font-size: 14px; margin: 5px 0;">🏢 ${userData.company}</p>` : ''}
                        ${userData.location ? `<p style="font-size: 14px; margin: 5px 0;">📍 ${userData.location}</p>` : ''}
                        ${userData.email ? `<p style="font-size: 14px; margin: 5px 0;">📧 ${userData.email}</p>` : ''}
                        ${userData.blog ? `<p style="font-size: 14px; margin: 5px 0;">🔗 <a href="${userData.blog}" target="_blank" style="color: #745C97;">${userData.blog}</a></p>` : ''}
                        ${userData.twitter_username ? `<p style="font-size: 14px; margin: 5px 0;">🐦 <a href="https://twitter.com/${userData.twitter_username}" target="_blank" style="color: #745C97;">@${userData.twitter_username}</a></p>` : ''}
                        
                        <a href="https://github.com/${username}" target="_blank" 
                           style="display: inline-block; margin-top: 15px; padding: 10px 20px; background: #745C97; color: white; text-decoration: none; border-radius: 6px; font-weight: 500;">
                            View on GitHub
                        </a>
                    </div>
                </div>
        `;

        // Add Contribution Graph
        html += `
            <div style="margin-bottom: 30px; padding: 20px; border: 1px solid #d1d5da; border-radius: 6px; background: white;">
                <h3 style="margin-top: 0; border-bottom: 1px solid #d1d5da; padding-bottom: 10px;">📊 Contribution Activity</h3>
                <div style="margin-top: 20px;">
                    <img src="https://ghchart.rshah.org/${username}" 
                         alt="GitHub Contribution Chart" 
                         style="width: 100%; max-width: 900px; display: block; margin: 0 auto;">
                </div>
                <p style="text-align: center; margin-top: 15px; font-size: 12px; color: #666;">
                    Contribution activity for the past year
                </p>
            </div>
        `;

        // Add Profile README if it exists
        if (readmeResponse.ok) {
            const readmeHtml = await readmeResponse.text();
            html += `
                <div style="margin-bottom: 30px; padding: 20px; border: 1px solid #d1d5da; border-radius: 6px; background: #526374;">
                    <h3 style="margin-top: 0; border-bottom: 1px solid #d1d5da; padding-bottom: 10px;">📌 Profile README</h3>
                    <div style="background: white; padding: 20px; border-radius: 6px;">
                        ${readmeHtml}
                    </div>
                </div>
            `;
        }

        // Add Repositories Section
        html += `
            <div>
                <h3 style="font-size: 24px; margin-bottom: 20px; border-bottom: 1px solid #d1d5da; padding-bottom: 10px;">
                    📚 Repositories (${userData.public_repos})
                </h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 15px;">
        `;

        // Sort repos by stars and show them
        const sortedRepos = reposData.sort((a, b) => b.stargazers_count - a.stargazers_count);
        
        sortedRepos.slice(0, 12).forEach(repo => {
            html += `
                <div style="border: 1px solid #d1d5da; padding: 16px; border-radius: 6px; background: white; transition: box-shadow 0.2s;">
                    <h4 style="margin: 0 0 8px 0; font-size: 16px;">
                        <a href="${repo.html_url}" target="_blank" style="color: #745C97; text-decoration: none; font-weight: 600;">${repo.name}</a>
                    </h4>
                    <p style="font-size: 14px; color: #586069; margin: 0 0 12px 0; line-height: 1.5; height: 42px; overflow: hidden;">
                        ${repo.description || 'No description available'}
                    </p>
                    <div style="display: flex; gap: 15px; font-size: 12px; color: #586069; align-items: center;">
                        ${repo.language ? `<span style="display: flex; align-items: center;"><span style="width: 12px; height: 12px; border-radius: 50%; background: #f1e05a; display: inline-block; margin-right: 4px;"></span>${repo.language}</span>` : ''}
                        <span>⭐ ${repo.stargazers_count}</span>
                        <span>🍴 ${repo.forks_count}</span>
                        ${repo.license ? `<span>⚖️ ${repo.license.spdx_id}</span>` : ''}
                    </div>
                </div>
            `;
        });

        html += `
                </div>
                ${userData.public_repos > 12 ? `<p style="text-align: center; margin-top: 20px;"><a href="https://github.com/${username}?tab=repositories" target="_blank" style="color: #745C97; font-weight: 500;">View all ${userData.public_repos} repositories →</a></p>` : ''}
            </div>
        `;

        html += `</div>`;
        document.getElementById('overview-container').innerHTML = html;
        
    } catch (error) {
        document.getElementById('overview-container').innerHTML = `
            <div style="padding: 20px; text-align: center;">
                <p style="color: red; font-size: 16px;">⚠️ Error loading GitHub profile: ${error.message}</p>
                <p><a href="https://github.com/${username}" target="_blank" style="color: #745C97;">View profile directly on GitHub →</a></p>
            </div>
        `;
    }
}

// Wait for DOM to be ready before calling the function
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', getProfileOverview);
} else {
    getProfileOverview();
}