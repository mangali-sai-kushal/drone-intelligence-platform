import React from 'react';
import './Media.css';
import { mediaStats, mediaItems, activeDrones, evidenceFolders, mediaTimelineEvents } from '../../Data/media';
import StatCard from '../../components/StatCard/StatCard';
import MediaExplorer from '../../components/MediaExplorer/MediaExplorer';
import DroneMediaIntelligence from '../../components/DroneMediaIntelligence/DroneMediaIntelligence';
import LiveFeedsWall from '../../components/LiveFeedsWall/LiveFeedsWall';
import EvidenceFolders from '../../components/EvidenceFolders/EvidenceFolders';
import MediaAnalytics from '../../components/MediaAnalytics/MediaAnalytics';
import MediaTimeline from '../../components/MediaTimeline/MediaTimeline';

const Media = () => {
    return (
        <div className="media-page">
            <div className="media-content-overlay">

                {/* Header Section */}
                <div className="media-header">
                    <div className="header-left">
                        <div className="title-wrapper">
                            <h1 className="tech-title">Media Intelligence Center</h1>
                            <span className="tech-subtitle">Surveillance & Evidence Management</span>
                        </div>
                    </div>
                    <div className="header-right actions-group">
                        <button className="btn-secondary">⬆ Upload Media</button>
                        <button className="btn-primary">📁 Export Evidence</button>
                    </div>
                </div>

                {/* Statistics Overview */}
                <div className="media-stats-row">
                    {mediaStats.map(stat => (
                        <StatCard key={stat.id} title={stat.title} value={stat.value} icon={stat.icon} type={stat.type} />
                    ))}
                </div>

                <div className="media-workspace">
                    {/* Section 3: Live Feeds Wall (Top priority for command center) */}
                    <LiveFeedsWall />

                    {/* Section 1: Media Explorer */}
                    <MediaExplorer items={mediaItems} />

                    {/* Section 2 & 4: Drone Media & Evidence */}
                    <div className="media-grid-2col">
                        <DroneMediaIntelligence drones={activeDrones} />
                        <EvidenceFolders folders={evidenceFolders} />
                    </div>

                    {/* Section 5 & 6: Analytics & Timeline */}
                    <div className="media-grid-2col">
                        <MediaAnalytics />
                        <MediaTimeline events={mediaTimelineEvents} />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Media;
