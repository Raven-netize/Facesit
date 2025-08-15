
        let analysisData = null;
        
        async function analyzeToken() {
            const tokenAddress = document.getElementById('tokenAddress').value;
            const walletAddress = document.getElementById('walletAddress').value;
            
            if (!tokenAddress) {
                alert('Please select a token to analyze');
                return;
            }
            
            // Show results section and loading
            document.getElementById('resultsSection').style.display = 'block';
            document.getElementById('loadingSection').style.display = 'block';
            document.getElementById('tokenInfo').style.display = 'none';
            document.getElementById('transactionsTable').style.display = 'none';
            document.getElementById('exportSection').style.display = 'none';
            
            try {
                // Simulate API call - In real implementation, this would call Solana RPC
                await simulateDataExtraction(tokenAddress, walletAddress);
            } catch (error) {
                showError('Error analyzing token: ' + error.message);
            }
        }
        
        async function simulateDataExtraction(tokenAddress, walletAddress) {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 3000));
            
            // Generate sample data based on token address
            const sampleData = generateSampleData(tokenAddress);
            analysisData = sampleData;
            
            // Hide loading and show results
            document.getElementById('loadingSection').style.display = 'none';
            displayTokenInfo(sampleData.tokenInfo);
            displayTransactions(sampleData.transactions);
            document.getElementById('exportSection').style.display = 'block';
        }
        
        function generateSampleData(tokenAddress) {
            // This is sample data - in production, this would come from Solana blockchain
            const tokenNames = {
                'FojBvYkSH1ebA9PFxtd4X3LWhv6AnQgh5Cyvh56GBAGS': 'BONK2.0',
                'Hek17paSjfLEECT2gnuSykdgBaxh45m1mw4kGcWLMZE7': 'PEPE SOL',
                '2udmwuDYZxLQWkgX6CmNJAmtYDtaz8BCfVg7Rh35h4fQ': 'DOGE KILLER'
            };
            
            const tokenInfo = {
                address: tokenAddress,
                name: tokenNames[tokenAddress] || 'Unknown Token',
                symbol: tokenNames[tokenAddress]?.replace(/[^A-Z]/g, '').substring(0, 4) || 'UNK',
                decimals: 9,
                totalSupply: '1,000,000,000',
                launchDate: '2024-01-15 14:30:22 UTC',
                currentPrice: (Math.random() * 0.001).toFixed(6),
                marketCap: '$' + (Math.random() * 10000000).toFixed(0),
                liquidityPool: '$' + (Math.random() * 1000000).toFixed(0),
                holderCount: Math.floor(Math.random() * 5000) + 1000,
                totalTransactions: Math.floor(Math.random() * 50000) + 10000
            };
            
            const transactions = [];
            const baseTime = Date.now() - (30 * 24 * 60 * 60 * 1000); // 30 days ago
            
            for (let i = 0; i < 50; i++) {
                const timestamp = new Date(baseTime + (i * 24 * 60 * 60 * 1000 / 50));
                const type = Math.random() > 0.5 ? 'BUY' : 'SELL';
                const amount = (Math.random() * 1000000).toFixed(0);
                const price = (Math.random() * 0.001).toFixed(6);
                const marketCap = (Math.random() * 10000000).toFixed(0);
                const liquidity = (Math.random() * 1000000).toFixed(0);
                const buyersCount = Math.floor(Math.random() * 100) + 10;
                const pnl = ((Math.random() - 0.5) * 1000).toFixed(2);
                const wallet = generateRandomWallet();
                
                transactions.push({
                    timestamp: timestamp.toISOString().replace('T', ' ').substring(0, 19),
                    type,
                    amount,
                    price,
                    marketCap,
                    liquidity,
                    buyersCount,
                    pnl,
                    wallet
                });
            }
            
            return { tokenInfo, transactions };
        }
        
        function generateRandomWallet() {
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            let result = '';
            for (let i = 0; i < 44; i++) {
                result += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            return result;
        }
        
        function displayTokenInfo(tokenInfo) {
            const grid = document.getElementById('tokenInfoGrid');
            grid.innerHTML = `
                <div class="info-item">
                    <div class="info-label">Token Name:</div>
                    <div>${tokenInfo.name} (${tokenInfo.symbol})</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Launch Date:</div>
                    <div>${tokenInfo.launchDate}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Current Price:</div>
                    <div>${tokenInfo.currentPrice} SOL</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Market Cap:</div>
                    <div>${tokenInfo.marketCap}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Liquidity Pool:</div>
                    <div>${tokenInfo.liquidityPool}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Total Supply:</div>
                    <div>${tokenInfo.totalSupply}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Holder Count:</div>
                    <div>${tokenInfo.holderCount}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Total Transactions:</div>
                    <div>${tokenInfo.totalTransactions}</div>
                </div>
            `;
            document.getElementById('tokenInfo').style.display = 'block';
        }
        
        function displayTransactions(transactions) {
            const tbody = document.getElementById('transactionsBody');
            tbody.innerHTML = transactions.map(tx => `
                <tr>
                    <td>${tx.timestamp}</td>
                    <td><span style="background: ${tx.type === 'BUY' ? '#d4edda' : '#f8d7da'}; color: ${tx.type === 'BUY' ? '#155724' : '#721c24'}; padding: 4px 8px; border-radius: 4px; font-size: 0.8em; font-weight: 600;">${tx.type}</span></td>
                    <td>${Number(tx.amount).toLocaleString()}</td>
                    <td>${tx.price}</td>
                    <td>$${Number(tx.marketCap).toLocaleString()}</td>
                    <td>$${Number(tx.liquidity).toLocaleString()}</td>
                    <td>${tx.buyersCount}</td>
                    <td class="${parseFloat(tx.pnl) >= 0 ? 'profit' : 'loss'}">$${tx.pnl}</td>
                    <td style="font-family: monospace; font-size: 0.8em;">${tx.wallet.substring(0, 8)}...${tx.wallet.substring(-8)}</td>
                </tr>
            `).join('');
            document.getElementById('transactionsTable').style.display = 'block';
        }
        
        function exportToCSV() {
            if (!analysisData) return;
            
            const csvContent = [
                // Header
                'Timestamp,Type,Amount,Price_SOL,Market_Cap_USD,Liquidity_USD,Buyers_Count,PnL_USD,Wallet_Address',
                // Data rows
                ...analysisData.transactions.map(tx => 
                    `${tx.timestamp},${tx.type},${tx.amount},${tx.price},${tx.marketCap},${tx.liquidity},${tx.buyersCount},${tx.pnl},${tx.wallet}`
                )
            ].join('\n');
            
            downloadFile(csvContent, 'memecoin_analysis.csv', 'text/csv');
        }
        
        function exportToJSON() {
            if (!analysisData) return;
            
            const jsonContent = JSON.stringify(analysisData, null, 2);
            downloadFile(jsonContent, 'memecoin_analysis.json', 'application/json');
        }
        
        function downloadFile(content, filename, mimeType) {
            const blob = new Blob([content], { type: mimeType });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = filename;
            link.click();
            URL.revokeObjectURL(url);
        }
        
        function showError(message) {
            document.getElementById('loadingSection').style.display = 'none';
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error';
            errorDiv.innerHTML = message;
            document.getElementById('resultsSection').appendChild(errorDiv);
        }
