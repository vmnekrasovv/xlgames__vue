<script setup>
	
</script>

<template>
	
	<main class="main-content">
			
		<section class="section section-page">
			
			<div class="container">
			
				<div class="section-top">
					<div class="section-title">
						<span>About</span>
					</div>
				</div>

				<div class="news-container">
					
					<img src="/images/about-us-2.webp" alt="" class="news-image">

					<p class="news-text">We are just gamers who created a platform for hosting game servers. Why? Here is our story...</p>
					<p class="news-text">In 2014, we were playing the popular shooter BF4. We also rented servers from hosting companies. Everything seemed fine, but we often faced problems with server lags. Despite the big money, the server performance left much to be desired. Later, when BF4 introduced servers with a 60Hz tickrate, lags became an integral part of servers, especially those hosting 64 players. It became almost impossible to play on such servers, which forced us to reduce the tickrate to 30Hz to reduce frequent lags. We just wanted to play, but we couldn’t, because at that time there was no company capable of providing a stable gameplay without lags on a 64-player server with a 60Hz tickrate. What could we do in such a situation? The right choice was to create our own hosting platform! We started learning about servers, how they work, why they lag, and what it takes to fix lag. It all started with this game, marking the beginning of our journey.</p>
					<p class="news-text">Today, our game server hosting is not limited to BF4. Since then, we have added many game servers that we now support. We offer reliable and high-performance BF4 server solutions for gamers and teams looking for a stable, smooth, lag-free gaming experience.</p>
					<p class="news-text">We offer:</p>
					<p class="news-text">Maximum Performance: Using modern hardware and high-speed communication channels for minimal latency and high stability. Every year, as new generations of processors are released, we introduce new plans with upgraded hardware.</p>
					<p class="news-text">Flexible Configurations: Customize the server settings to suit your needs - from the number of players to the CPU power for any budget. High-tier plans and dedicated servers are ideal for large communities that need maximum performance, while low-tier plans are ideal for small groups of friends.</p>
					<p class="news-text">Convenient control panel: an intuitive interface for managing the server, configuring mods, changing settings and monitoring. We are constantly improving it, adding new features and capabilities.</p>
					<p class="news-text">Automatic server and mod updates: always up-to-date versions of games as they are released on Steam, as well as regular addition of new game servers.</p>
					<p class="news-text">DDoS protection: our AntiDDoS Game plans protect your project from all types of attacks. Our engineers are constantly improving the protection system, adding new filters for each game. You can focus exclusively on your project.</p>

				</div>

			
			</div> <!-- /container -->

		</section>

	</main> <!-- /main-content -->

</template>

<style scoped lang="scss">

	.container {
		max-width: 900px;
	}

	.news-image {
      display: block;
      width: 100%;
      margin-bottom: 30px;
      border-radius: 16px;
      height: 350px;
        object-fit: cover;
        object-position: top;
    }


    .news-text {
      font-size: 15px;
      line-height: 25px;
    }
</style>